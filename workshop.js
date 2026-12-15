(()=>{"use strict";const Ch=(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ri={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pn=0,Pn=1,vn=2,On=3,Wi=0,It=1,ai=2,be=3,Fe=0,Tt=1,we=2,Ce=0,Ie=1,Ks=2,oi=3,gi=4,Fi=5,qe=100,he=101,_t=102,Jn=103,Rr=104,bi=200,Wn=201,rn=202,Je=203,Ee=204,In=205,ot=206,Yt=207,ke=208,Xi=209,Qn=210,Ge=211,Bn=212,ns=213,Xn=214,An=0,En=1,Ci=2,zn=3,ce=4,Ht=5,Mt=6,nt=7,yn=0,Mn=1,li=2,Tn=0,Ts=1,ps=2,ci=3,St=4,Zt=5,se=6,Lt=7,Kt="attached",Ae="detached",He=300,Oe=301,We=302,xi=303,an=304,jn=306,kn=1e3,un=1001,$n=1002,on=1003,qn=1004,ks=1004,Ln=1005,Qe=1005,ve=1006,ti=1007,qi=1007,ln=1008,Vn=1008,re=1009,is=1010,wi=1011,Yi=1012,_i=1013,Ye=1014,hi=1015,Oi=1016,Ri=1017,Ds=1018,ui=1020,Gt=35902,ee=1021,ye=1022,qt=1023,De=1024,ue=1025,xe=1026,Sn=1027,xn=1028,vi=1029,yi=1030,Pi=1031,ra=1032,ms=1033,Bi=33776,Cs=33777,Vs=33778,gr=33779,Ai=35840,Rs=35841,gs=35842,Hs=35843,Js=36196,Hn=37492,Pr=37496,Ps=37808,Qs=37809,ei=37810,Ir=37811,ss=37812,js=37813,Lr=37814,L=37815,Q=37816,dt=37817,yt=37818,jt=37819,Be=37820,Dn=37821,bn=36492,Ii=36494,Cn=36495,Li=36283,Zi=36284,xs=36285,_s=36286,Xa=2200,rs=2201,aa=2202,Dr=2300,$s=2301,tr=2302,Di=2400,er=2401,oa=2402,zi=2500,Ur=2501,Xl=0,ql=1,Yl=2,la=3200,wo=3201,Zl=3202,Kl=3203,Gs=0,Jl=1,ki="",Ki="srgb",Ws="srgb-linear",qa="display-p3",v="display-p3-linear",N="linear",I="srgb",O="rec709",F="p3",J=0,j=7680,At=7681,ft=7682,pe=7683,ze=34055,Nn=34056,fi=5386,_n=512,Ei=513,mn=514,en=515,as=516,Fn=517,nr=518,Ao=519,Ya=512,Eo=513,ca=514,os=515,To=516,ha=517,Ql=518,jl=519,ua=35044,Rh=35048,$l=35040,Ph=35045,Ih=35049,Za=35041,Xs=35046,Lh=35050,tc=35042,nv="100",Dh="300 es",ir=2e3,Co=2001;class sr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Vi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uh=1234567;const Nr=Math.PI/180,fa=180/Math.PI;function vs(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vi[s&255]+Vi[s>>8&255]+Vi[s>>16&255]+Vi[s>>24&255]+"-"+Vi[t&255]+Vi[t>>8&255]+"-"+Vi[t>>16&15|64]+Vi[t>>24&255]+"-"+Vi[e&63|128]+Vi[e>>8&255]+"-"+Vi[e>>16&255]+Vi[e>>24&255]+Vi[n&255]+Vi[n>>8&255]+Vi[n>>16&255]+Vi[n>>24&255]).toLowerCase()}function Yn(s,t,e){return Math.max(t,Math.min(e,s))}function ec(s,t){return(s%t+t)%t}function fd(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function dd(s,t,e){return s!==t?(e-s)/(t-s):0}function Ka(s,t,e){return(1-e)*s+e*t}function pd(s,t,e,n){return Ka(s,t,1-Math.exp(-e*n))}function md(s,t=1){return t-Math.abs(ec(s,t*2)-t)}function gd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function xd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function _d(s,t){return s+Math.floor(Math.random()*(t-s+1))}function vd(s,t){return s+Math.random()*(t-s)}function yd(s){return s*(.5-Math.random())}function Md(s){s!==void 0&&(Uh=s);let t=Uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Sd(s){return s*Nr}function bd(s){return s*fa}function wd(s){return(s&s-1)===0&&s!==0}function Ad(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Ed(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Td(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*m,l*d,o*c);break;case"YXY":s.set(l*d,o*h,l*m,o*c);break;case"ZYZ":s.set(l*m,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ji(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Re(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const iv={DEG2RAD:Nr,RAD2DEG:fa,generateUUID:vs,clamp:Yn,euclideanModulo:ec,mapLinear:fd,inverseLerp:dd,lerp:Ka,damp:pd,pingpong:md,smoothstep:gd,smootherstep:xd,randInt:_d,randFloat:vd,randFloatSpread:yd,seededRandom:Md,degToRad:Sd,radToDeg:bd,isPowerOfTwo:wd,ceilPowerOfTwo:Ad,floorPowerOfTwo:Ed,setQuaternionFromProperEuler:Td,normalize:Re,denormalize:Ji};class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Le{constructor(t,e,n,i,r,a,o,l,c){Le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c)}set(t,e,n,i,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=i[0],g=i[3],p=i[6],M=i[1],_=i[4],S=i[7],U=i[2],E=i[5],T=i[8];return r[0]=a*x+o*M+l*U,r[3]=a*g+o*_+l*E,r[6]=a*p+o*S+l*T,r[1]=c*x+h*M+u*U,r[4]=c*g+h*_+u*E,r[7]=c*p+h*S+u*T,r[2]=f*x+d*M+m*U,r[5]=f*g+d*_+m*E,r[8]=f*p+d*S+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=f*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-i*c,i*l,-i*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(nc.makeScale(t,e)),this}rotate(t){return this.premultiply(nc.makeRotation(-t)),this}translate(t,e){return this.premultiply(nc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const nc=new Le;function Nh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}const Cd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function da(s,t){return new Cd[s](t)}function Ja(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Rd(){const s=Ja("canvas");return s.style.display="block",s}const Fh={};function Ro(s){s in Fh||(Fh[s]=!0,console.warn(s))}function Pd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Id(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ld(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Oh=new Le().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Bh=new Le().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qa={[Ws]:{transfer:N,primaries:O,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s,fromReference:s=>s},[Ki]:{transfer:I,primaries:O,luminanceCoefficients:[.2126,.7152,.0722],toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[v]:{transfer:N,primaries:F,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.applyMatrix3(Bh),fromReference:s=>s.applyMatrix3(Oh)},[qa]:{transfer:I,primaries:F,luminanceCoefficients:[.2289,.6917,.0793],toReference:s=>s.convertSRGBToLinear().applyMatrix3(Bh),fromReference:s=>s.applyMatrix3(Oh).convertLinearToSRGB()}},Dd=new Set([Ws,v]),cn={enabled:!0,_workingColorSpace:Ws,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Dd.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,t,e){if(this.enabled===!1||t===e||!t||!e)return s;const n=Qa[t].toReference,i=Qa[e].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,t){return this.convert(s,this._workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this._workingColorSpace)},getPrimaries:function(s){return Qa[s].primaries},getTransfer:function(s){return s===ki?N:Qa[s].transfer},getLuminanceCoefficients:function(s,t=this._workingColorSpace){return s.fromArray(Qa[t].luminanceCoefficients)}};function pa(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ic(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ma;class Ud{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ma===void 0&&(ma=Ja("canvas")),ma.width=t.width,ma.height=t.height;const n=ma.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ma}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ja("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=pa(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(pa(e[n]/255)*255):e[n]=pa(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Nd=0;class ga{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=vs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(sc(i[a].image)):r.push(sc(i[a]))}else r=sc(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function sc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ud.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Fd=0;class ni extends sr{constructor(t=ni.DEFAULT_IMAGE,e=ni.DEFAULT_MAPPING,n=un,i=un,r=ve,a=ln,o=qt,l=re,c=ni.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=vs(),this.name="",this.source=new ga(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==He)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case kn:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case $n:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case kn:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case $n:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ni.DEFAULT_IMAGE=null,ni.DEFAULT_MAPPING=He,ni.DEFAULT_ANISOTROPY=1;class je{constructor(t=0,e=0,n=0,i=1){je.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,S=(d+1)/2,U=(p+1)/2,E=(h+f)/4,T=(u+x)/4,D=(m+g)/4;return _>S&&_>U?_<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(_),i=E/n,r=T/n):S>U?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=E/i,r=D/i):U<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(U),n=T/r,i=D/r),this.set(n,i,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(u-x)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Od extends sr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ni(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ga(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Us extends Od{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class rc extends ni{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class sv extends Us{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new rc(null,t,e,n),this.texture.isRenderTargetTexture=!0}}class zh extends ni{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=on,this.minFilter=on,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class rv extends Us{constructor(t=1,e=1,n=1,i={}){super(t,e,i),this.isWebGL3DRenderTarget=!0,this.depth=n,this.texture=new zh(null,t,e,n),this.texture.isRenderTargetTexture=!0}}class ls{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==m){let g=1-o;const p=l*f+c*d+h*m+u*x,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const U=Math.sqrt(_),E=Math.atan2(U,p*M);g=Math.sin(g*E)/U,o=Math.sin(o*E)/U}const S=o*M;if(l=l*g+f*S,c=c*g+d*S,h=h*g+m*S,u=u*g+x*S,g===1-o){const U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),d=l(i/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-i)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-i)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=i*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(kh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(kh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ac.copy(this).projectOnVector(t),this.sub(ac)}reflect(t){return this.sub(ac.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Yn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ac=new R,kh=new ls;class cs{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ns.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ns.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ns.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ns):Ns.fromBufferAttribute(r,a),Ns.applyMatrix4(t.matrixWorld),this.expandByPoint(Ns);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ns),Ns.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ja),Io.subVectors(this.max,ja),xa.subVectors(t.a,ja),_a.subVectors(t.b,ja),va.subVectors(t.c,ja),xr.subVectors(_a,xa),_r.subVectors(va,_a),Fr.subVectors(xa,va);let e=[0,-xr.z,xr.y,0,-_r.z,_r.y,0,-Fr.z,Fr.y,xr.z,0,-xr.x,_r.z,0,-_r.x,Fr.z,0,-Fr.x,-xr.y,xr.x,0,-_r.y,_r.x,0,-Fr.y,Fr.x,0];return!oc(e,xa,_a,va,Io)||(e=[1,0,0,0,1,0,0,0,1],!oc(e,xa,_a,va,Io))?!1:(Lo.crossVectors(xr,_r),e=[Lo.x,Lo.y,Lo.z],oc(e,xa,_a,va,Io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ns).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ns).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const rr=[new R,new R,new R,new R,new R,new R,new R,new R],Ns=new R,Po=new cs,xa=new R,_a=new R,va=new R,xr=new R,_r=new R,Fr=new R,ja=new R,Io=new R,Lo=new R,Or=new R;function oc(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Or.fromArray(s,r);const o=i.x*Math.abs(Or.x)+i.y*Math.abs(Or.y)+i.z*Math.abs(Or.z),l=t.dot(Or),c=e.dot(Or),h=n.dot(Or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bd=new cs,$a=new R,lc=new R;class Qi{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Bd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;$a.subVectors(t,this.center);const e=$a.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector($a,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint($a.copy(t.center).add(lc)),this.expandByPoint($a.copy(t.center).sub(lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ar=new R,cc=new R,Do=new R,vr=new R,hc=new R,Uo=new R,uc=new R;class to{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ar)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ar.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ar.copy(this.origin).addScaledVector(this.direction,e),ar.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){cc.copy(t).add(e).multiplyScalar(.5),Do.copy(e).sub(t).normalize(),vr.copy(this.origin).sub(cc);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Do),o=vr.dot(this.direction),l=-vr.dot(Do),c=vr.lengthSq(),h=Math.abs(1-a*a);let u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){const x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(cc).addScaledVector(Do,f),d}intersectSphere(t,e){ar.subVectors(t.center,this.origin);const n=ar.dot(this.direction),i=ar.dot(ar)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,ar)!==null}intersectTriangle(t,e,n,i,r){hc.subVectors(e,t),Uo.subVectors(n,t),uc.crossVectors(hc,Uo);let a=this.direction.dot(uc),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;vr.subVectors(this.origin,t);const l=o*this.direction.dot(Uo.crossVectors(vr,Uo));if(l<0)return null;const c=o*this.direction.dot(hc.cross(vr));if(c<0||l+c>a)return null;const h=-o*vr.dot(uc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,i,r,a,o,l,c,h,u,f,d,m,x,g){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,l,c,h,u,f,d,m,x,g)}set(t,e,n,i,r,a,o,l,c,h,u,f,d,m,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ya.setFromMatrixColumn(t,0).length(),r=1/ya.setFromMatrixColumn(t,1).length(),a=1/ya.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f+x*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,m=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,m=o*h,x=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){const f=a*l,d=a*c,m=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zd,t,kd)}lookAt(t,e,n){const i=this.elements;return ys.subVectors(t,e),ys.lengthSq()===0&&(ys.z=1),ys.normalize(),yr.crossVectors(n,ys),yr.lengthSq()===0&&(Math.abs(n.z)===1?ys.x+=1e-4:ys.z+=1e-4,ys.normalize(),yr.crossVectors(n,ys)),yr.normalize(),No.crossVectors(ys,yr),i[0]=yr.x,i[4]=No.x,i[8]=ys.x,i[1]=yr.y,i[5]=No.y,i[9]=ys.y,i[2]=yr.z,i[6]=No.z,i[10]=ys.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],M=n[3],_=n[7],S=n[11],U=n[15],E=i[0],T=i[4],D=i[8],Z=i[12],y=i[1],w=i[5],Y=i[9],X=i[13],K=i[2],ut=i[6],W=i[10],mt=i[14],et=i[3],Ut=i[7],Ot=i[11],Bt=i[15];return r[0]=a*E+o*y+l*K+c*et,r[4]=a*T+o*w+l*ut+c*Ut,r[8]=a*D+o*Y+l*W+c*Ot,r[12]=a*Z+o*X+l*mt+c*Bt,r[1]=h*E+u*y+f*K+d*et,r[5]=h*T+u*w+f*ut+d*Ut,r[9]=h*D+u*Y+f*W+d*Ot,r[13]=h*Z+u*X+f*mt+d*Bt,r[2]=m*E+x*y+g*K+p*et,r[6]=m*T+x*w+g*ut+p*Ut,r[10]=m*D+x*Y+g*W+p*Ot,r[14]=m*Z+x*X+g*mt+p*Bt,r[3]=M*E+_*y+S*K+U*et,r[7]=M*T+_*w+S*ut+U*Ut,r[11]=M*D+_*Y+S*W+U*Ot,r[15]=M*Z+_*X+S*mt+U*Bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],g=t[11],p=t[15];return m*(+r*l*u-i*c*u-r*o*f+n*c*f+i*o*d-n*l*d)+x*(+e*l*d-e*c*f+r*a*f-i*a*d+i*c*h-r*l*h)+g*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-i*o*h-e*l*u+e*o*f+i*a*u-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],g=t[14],p=t[15],M=u*g*c-x*f*c+x*l*d-o*g*d-u*l*p+o*f*p,_=m*f*c-h*g*c-m*l*d+a*g*d+h*l*p-a*f*p,S=h*x*c-m*u*c+m*o*d-a*x*d-h*o*p+a*u*p,U=m*u*l-h*x*l-m*o*f+a*x*f+h*o*g-a*u*g,E=e*M+n*_+i*S+r*U;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=M*T,t[1]=(x*f*r-u*g*r-x*i*d+n*g*d+u*i*p-n*f*p)*T,t[2]=(o*g*r-x*l*r+x*i*c-n*g*c-o*i*p+n*l*p)*T,t[3]=(u*l*r-o*f*r-u*i*c+n*f*c+o*i*d-n*l*d)*T,t[4]=_*T,t[5]=(h*g*r-m*f*r+m*i*d-e*g*d-h*i*p+e*f*p)*T,t[6]=(m*l*r-a*g*r-m*i*c+e*g*c+a*i*p-e*l*p)*T,t[7]=(a*f*r-h*l*r+h*i*c-e*f*c-a*i*d+e*l*d)*T,t[8]=S*T,t[9]=(m*u*r-h*x*r-m*n*d+e*x*d+h*n*p-e*u*p)*T,t[10]=(a*x*r-m*o*r+m*n*c-e*x*c-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*T,t[12]=U*T,t[13]=(h*x*i-m*u*i+m*n*f-e*x*f-h*n*g+e*u*g)*T,t[14]=(m*o*i-a*x*i-m*n*l+e*x*l+a*n*g-e*o*g)*T,t[15]=(a*u*i-h*o*i+h*n*l-e*u*l-a*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,x=a*h,g=a*u,p=o*u,M=l*c,_=l*h,S=l*u,U=n.x,E=n.y,T=n.z;return i[0]=(1-(x+p))*U,i[1]=(d+S)*U,i[2]=(m-_)*U,i[3]=0,i[4]=(d-S)*E,i[5]=(1-(f+p))*E,i[6]=(g+M)*E,i[7]=0,i[8]=(m+_)*T,i[9]=(g-M)*T,i[10]=(1-(f+x))*T,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ya.set(i[0],i[1],i[2]).length();const a=ya.set(i[4],i[5],i[6]).length(),o=ya.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Fs.copy(this);const c=1/r,h=1/a,u=1/o;return Fs.elements[0]*=c,Fs.elements[1]*=c,Fs.elements[2]*=c,Fs.elements[4]*=h,Fs.elements[5]*=h,Fs.elements[6]*=h,Fs.elements[8]*=u,Fs.elements[9]*=u,Fs.elements[10]*=u,e.setFromRotationMatrix(Fs),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=ir){const l=this.elements,c=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),f=(n+i)/(n-i);let d,m;if(o===ir)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Co)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ir){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(a-r),f=(e+t)*c,d=(n+i)*h;let m,x;if(o===ir)m=(a+r)*u,x=-2*u;else if(o===Co)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ya=new R,Fs=new fe,zd=new R(0,0,0),kd=new R(1,1,1),yr=new R,No=new R,ys=new R,Vh=new fe,Hh=new ls;class Ms{constructor(t=0,e=0,n=0,i=Ms.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Yn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Yn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ms.DEFAULT_ORDER="XYZ";class fc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Vd=0;const Gh=new R,Ma=new ls,or=new fe,Fo=new R,eo=new R,Hd=new R,Gd=new ls,Wh=new R(1,0,0),Xh=new R(0,1,0),qh=new R(0,0,1),Yh={type:"added"},Wd={type:"removed"},Sa={type:"childadded",child:null},dc={type:"childremoved",child:null};class $e extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vd++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$e.DEFAULT_UP.clone();const t=new R,e=new Ms,n=new ls,i=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new fe},normalMatrix:{value:new Le}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=$e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ma.setFromAxisAngle(t,e),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(t,e){return Ma.setFromAxisAngle(t,e),this.quaternion.premultiply(Ma),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Gh.copy(t).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fo.copy(t):Fo.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(eo,Fo,this.up):or.lookAt(Fo,eo,this.up),this.quaternion.setFromRotationMatrix(or),i&&(or.extractRotation(i.matrixWorld),Ma.setFromRotationMatrix(or),this.quaternion.premultiply(Ma.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yh),Sa.child=t,this.dispatchEvent(Sa),Sa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wd),dc.child=t,this.dispatchEvent(dc),dc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),or.multiply(t.parent.matrixWorld)),t.applyMatrix4(or),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yh),Sa.child=t,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,t,Hd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,Gd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}$e.DEFAULT_UP=new R(0,1,0),$e.DEFAULT_MATRIX_AUTO_UPDATE=!0,$e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Os=new R,lr=new R,pc=new R,cr=new R,ba=new R,wa=new R,Zh=new R,mc=new R,gc=new R,xc=new R,_c=new je,vc=new je,yc=new je;class Ss{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Os.subVectors(t,e),i.cross(Os);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Os.subVectors(i,e),lr.subVectors(n,e),pc.subVectors(t,e);const a=Os.dot(Os),o=Os.dot(lr),l=Os.dot(pc),c=lr.dot(lr),h=lr.dot(pc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(t,e,n,i,r,a,o,l){return this.getBarycoord(t,e,n,i,cr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cr.x),l.addScaledVector(a,cr.y),l.addScaledVector(o,cr.z),l)}static getInterpolatedAttribute(t,e,n,i,r,a){return _c.setScalar(0),vc.setScalar(0),yc.setScalar(0),_c.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(_c,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(yc,r.z),a}static isFrontFacing(t,e,n,i){return Os.subVectors(n,e),lr.subVectors(t,e),Os.cross(lr).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Os.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Os.cross(lr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(.3333333333333333)}getNormal(t){return Ss.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ss.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Ss.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Ss.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ss.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;ba.subVectors(i,n),wa.subVectors(r,n),mc.subVectors(t,n);const l=ba.dot(mc),c=wa.dot(mc);if(l<=0&&c<=0)return e.copy(n);gc.subVectors(t,i);const h=ba.dot(gc),u=wa.dot(gc);if(h>=0&&u<=h)return e.copy(i);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ba,a);xc.subVectors(t,r);const d=ba.dot(xc),m=wa.dot(xc);if(m>=0&&d<=m)return e.copy(r);const x=d*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(wa,o);const g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Zh.subVectors(r,i),o=(u-h)/(u-h+(d-m)),e.copy(i).addScaledVector(Zh,o);const p=1/(g+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(ba,a).addScaledVector(wa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mr={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function Mc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<.16666666666666666?s+(t-s)*6*e:e<.5?t:e<.6666666666666666?s+(t-s)*6*(.6666666666666666-e):s}class Dt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ki){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,cn.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=cn.workingColorSpace){return this.r=t,this.g=e,this.b=n,cn.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=cn.workingColorSpace){if(t=ec(t,1),e=Yn(e,0,1),n=Yn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Mc(a,r,t+.3333333333333333),this.g=Mc(a,r,t),this.b=Mc(a,r,t-.3333333333333333)}return cn.toWorkingColorSpace(this,i),this}setStyle(t,e=Ki){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ki){const n=Kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=pa(t.r),this.g=pa(t.g),this.b=pa(t.b),this}copyLinearToSRGB(t){return this.r=ic(t.r),this.g=ic(t.g),this.b=ic(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ki){return cn.fromWorkingColorSpace(Hi.copy(this),t),Math.round(Yn(Hi.r*255,0,255))*65536+Math.round(Yn(Hi.g*255,0,255))*256+Math.round(Yn(Hi.b*255,0,255))}getHexString(t=Ki){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=cn.workingColorSpace){cn.fromWorkingColorSpace(Hi.copy(this),e);const n=Hi.r,i=Hi.g,r=Hi.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=cn.workingColorSpace){return cn.fromWorkingColorSpace(Hi.copy(this),e),t.r=Hi.r,t.g=Hi.g,t.b=Hi.b,t}getStyle(t=Ki){cn.fromWorkingColorSpace(Hi.copy(this),t);const e=Hi.r,n=Hi.g,i=Hi.b;return t!==Ki?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Mr),this.setHSL(Mr.h+t,Mr.s+e,Mr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mr),t.getHSL(Oo);const n=Ka(Mr.h,Oo.h,e),i=Ka(Mr.s,Oo.s,e),r=Ka(Mr.l,Oo.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hi=new Dt;Dt.NAMES=Kh;let Xd=0;class ji extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=Ie,this.side=Fe,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ee,this.blendDst=In,this.blendEquation=qe,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Dt(0,0,0),this.blendAlpha=0,this.depthFunc=zn,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ao,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=j,this.stencilZFail=j,this.stencilZPass=j,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ie&&(n.blending=this.blending),this.side!==Fe&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ee&&(n.blendSrc=this.blendSrc),this.blendDst!==In&&(n.blendDst=this.blendDst),this.blendEquation!==qe&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zn&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ao&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==j&&(n.stencilFail=this.stencilFail),this.stencilZFail!==j&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==j&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Sr extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.combine=yn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const hr=qd();function qd(){const s=new ArrayBuffer(4),t=new Float32Array(s),e=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}function hs(s){Math.abs(s)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),s=Yn(s,-65504,65504),hr.floatView[0]=s;const t=hr.uint32View[0],e=t>>23&511;return hr.baseTable[e]+((t&8388607)>>hr.shiftTable[e])}function no(s){const t=s>>10;return hr.uint32View[0]=hr.mantissaTable[hr.offsetTable[t]+(s&1023)]+hr.exponentTable[t],hr.floatView[0]}const av={toHalfFloat:hs,fromHalfFloat:no},di=new R,Bo=new at;class wn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ua,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Bo.fromBufferAttribute(this,e),Bo.applyMatrix3(t),this.setXY(e,Bo.x,Bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)di.fromBufferAttribute(this,e),di.applyMatrix3(t),this.setXYZ(e,di.x,di.y,di.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)di.fromBufferAttribute(this,e),di.applyMatrix4(t),this.setXYZ(e,di.x,di.y,di.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)di.fromBufferAttribute(this,e),di.applyNormalMatrix(t),this.setXYZ(e,di.x,di.y,di.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)di.fromBufferAttribute(this,e),di.transformDirection(t),this.setXYZ(e,di.x,di.y,di.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ua&&(t.usage=this.usage),t}}class ov extends wn{constructor(t,e,n){super(new Int8Array(t),e,n)}}class lv extends wn{constructor(t,e,n){super(new Uint8Array(t),e,n)}}class cv extends wn{constructor(t,e,n){super(new Uint8ClampedArray(t),e,n)}}class hv extends wn{constructor(t,e,n){super(new Int16Array(t),e,n)}}class Jh extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class uv extends wn{constructor(t,e,n){super(new Int32Array(t),e,n)}}class Qh extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class fv extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n),this.isFloat16BufferAttribute=!0}getX(t){let e=no(this.array[t*this.itemSize]);return this.normalized&&(e=Ji(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=hs(e),this}getY(t){let e=no(this.array[t*this.itemSize+1]);return this.normalized&&(e=Ji(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=hs(e),this}getZ(t){let e=no(this.array[t*this.itemSize+2]);return this.normalized&&(e=Ji(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=hs(e),this}getW(t){let e=no(this.array[t*this.itemSize+3]);return this.normalized&&(e=Ji(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=hs(e),this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.array[t+0]=hs(e),this.array[t+1]=hs(n),this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.array[t+0]=hs(e),this.array[t+1]=hs(n),this.array[t+2]=hs(i),this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),r=Re(r,this.array)),this.array[t+0]=hs(e),this.array[t+1]=hs(n),this.array[t+2]=hs(i),this.array[t+3]=hs(r),this}}class $t extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Yd=0;const Is=new fe,Sc=new $e,Aa=new R,bs=new cs,io=new cs,Ti=new R;class Ue extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?Qh:Jh)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Is.makeRotationFromQuaternion(t),this.applyMatrix4(Is),this}rotateX(t){return Is.makeRotationX(t),this.applyMatrix4(Is),this}rotateY(t){return Is.makeRotationY(t),this.applyMatrix4(Is),this}rotateZ(t){return Is.makeRotationZ(t),this.applyMatrix4(Is),this}translate(t,e,n){return Is.makeTranslation(t,e,n),this.applyMatrix4(Is),this}scale(t,e,n){return Is.makeScale(t,e,n),this.applyMatrix4(Is),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Aa).negate(),this.translate(Aa.x,Aa.y,Aa.z),this}setFromPoints(t){const e=[];for(let n=0,i=t.length;n<i;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $t(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];bs.setFromBufferAttribute(r),this.morphTargetsRelative?(Ti.addVectors(this.boundingBox.min,bs.min),this.boundingBox.expandByPoint(Ti),Ti.addVectors(this.boundingBox.max,bs.max),this.boundingBox.expandByPoint(Ti)):(this.boundingBox.expandByPoint(bs.min),this.boundingBox.expandByPoint(bs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(bs.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];io.setFromBufferAttribute(o),this.morphTargetsRelative?(Ti.addVectors(bs.min,io.min),bs.expandByPoint(Ti),Ti.addVectors(bs.max,io.max),bs.expandByPoint(Ti)):(bs.expandByPoint(io.min),bs.expandByPoint(io.max))}bs.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ti.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ti));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ti.fromBufferAttribute(o,c),l&&(Aa.fromBufferAttribute(t,c),Ti.add(Aa)),i=Math.max(i,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new R,l[D]=new R;const c=new R,h=new R,u=new R,f=new at,d=new at,m=new at,x=new R,g=new R;function p(D,Z,y){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,Z),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,D),d.fromBufferAttribute(r,Z),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),d.sub(f),m.sub(f);const w=1/(d.x*m.y-m.x*d.y);isFinite(w)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(w),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(w),o[D].add(x),o[Z].add(x),o[y].add(x),l[D].add(g),l[Z].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,Z=M.length;D<Z;++D){const y=M[D],w=y.start,Y=y.count;for(let X=w,K=w+Y;X<K;X+=3)p(t.getX(X+0),t.getX(X+1),t.getX(X+2))}const _=new R,S=new R,U=new R,E=new R;function T(D){U.fromBufferAttribute(i,D),E.copy(U);const Z=o[D];_.copy(Z),_.sub(U.multiplyScalar(U.dot(Z))).normalize(),S.crossVectors(E,Z);const w=S.dot(l[D])<0?-1:1;a.setXYZW(D,_.x,_.y,_.z,w)}for(let D=0,Z=M.length;D<Z;++D){const y=M[D],w=y.start,Y=y.count;for(let X=w,K=w+Y;X<K;X+=3)T(t.getX(X+0)),T(t.getX(X+1)),T(t.getX(X+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ti.fromBufferAttribute(t,e),Ti.normalize(),t.setXYZ(e,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[m++]=c[d++]}return new wn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ue,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const jh=new fe,Br=new to,zo=new Qi,$h=new R,ko=new R,Vo=new R,Ho=new R,bc=new R,Go=new R,tu=new R,Wo=new R;class pi extends $e{constructor(t=new Ue,e=new Sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(bc.fromBufferAttribute(u,t),a?Go.addScaledVector(bc,h):Go.addScaledVector(bc.sub(e),h))}e.add(Go)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),Br.copy(t.ray).recast(t.near),!(zo.containsPoint(Br.origin)===!1&&(Br.intersectSphere(zo,$h)===null||Br.origin.distanceToSquared($h)>(t.far-t.near)**2))&&(jh.copy(r).invert(),Br.copy(t.ray).applyMatrix4(jh),!(n.boundingBox!==null&&Br.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Br)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=a[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let S=M,U=_;S<U;S+=3){const E=o.getX(S),T=o.getX(S+1),D=o.getX(S+2);i=Xo(this,p,t,n,c,h,u,E,T,D),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const M=o.getX(g),_=o.getX(g+1),S=o.getX(g+2);i=Xo(this,a,t,n,c,h,u,M,_,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){const g=f[m],p=a[g.materialIndex],M=Math.max(g.start,d.start),_=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let S=M,U=_;S<U;S+=3){const E=S,T=S+1,D=S+2;i=Xo(this,p,t,n,c,h,u,E,T,D),i&&(i.faceIndex=Math.floor(S/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){const M=g,_=g+1,S=g+2;i=Xo(this,a,t,n,c,h,u,M,_,S),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Zd(s,t,e,n,i,r,a,o){let l;if(t.side===Tt?l=n.intersectTriangle(a,r,i,!0,o):l=n.intersectTriangle(i,r,a,t.side===Fe,o),l===null)return null;Wo.copy(o),Wo.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Wo);return c<e.near||c>e.far?null:{distance:c,point:Wo.clone(),object:s}}function Xo(s,t,e,n,i,r,a,o,l,c){s.getVertexPosition(o,ko),s.getVertexPosition(l,Vo),s.getVertexPosition(c,Ho);const h=Zd(s,t,e,n,ko,Vo,Ho,tu);if(h){const u=new R;Ss.getBarycoord(tu,ko,Vo,Ho,u),i&&(h.uv=Ss.getInterpolatedAttribute(i,o,l,c,u,new at)),r&&(h.uv1=Ss.getInterpolatedAttribute(r,o,l,c,u,new at)),a&&(h.normal=Ss.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new R,materialIndex:0};Ss.getNormal(ko,Vo,Ho,f.normal),h.face=f,h.barycoord=u}return h}class zr extends Ue{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function m(x,g,p,M,_,S,U,E,T,D,Z){const y=S/T,w=U/D,Y=S/2,X=U/2,K=E/2,ut=T+1,W=D+1;let mt=0,et=0;const Ut=new R;for(let Ot=0;Ot<W;Ot++){const Bt=Ot*w-X;for(let Xe=0;Xe<ut;Xe++){const sn=Xe*y-Y;Ut[x]=sn*M,Ut[g]=Bt*_,Ut[p]=K,c.push(Ut.x,Ut.y,Ut.z),Ut[x]=0,Ut[g]=0,Ut[p]=E>0?1:-1,h.push(Ut.x,Ut.y,Ut.z),u.push(Xe/T),u.push(1-Ot/D),mt+=1}}for(let Ot=0;Ot<D;Ot++)for(let Bt=0;Bt<T;Bt++){const Xe=f+Bt+ut*Ot,sn=f+Bt+ut*(Ot+1),it=f+(Bt+1)+ut*(Ot+1),gt=f+(Bt+1)+ut*Ot;l.push(Xe,sn,gt),l.push(sn,it,gt),et+=6}o.addGroup(d,et,Z),d+=et,f+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ea(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function $i(s){const t={};for(let e=0;e<s.length;e++){const n=Ea(s[e]);for(const i in n)t[i]=n[i]}return t}function Kd(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function eu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:cn.workingColorSpace}const Jd={clone:Ea,merge:$i};var Qd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bs extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qd,this.fragmentShader=jd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ea(t.uniforms),this.uniformsGroups=Kd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wc extends $e{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=ir}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const br=new R,nu=new at,iu=new at;class Ui extends wc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){br.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(br.x,br.y).multiplyScalar(-t/br.z),br.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(br.x,br.y).multiplyScalar(-t/br.z)}getViewSize(t,e){return this.getViewBounds(t,nu,iu),e.subVectors(iu,nu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,e-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ta=-90,Ca=1;class $d extends $e{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ui(Ta,Ca,t,e);i.layers=this.layers,this.add(i);const r=new Ui(Ta,Ca,t,e);r.layers=this.layers,this.add(r);const a=new Ui(Ta,Ca,t,e);a.layers=this.layers,this.add(a);const o=new Ui(Ta,Ca,t,e);o.layers=this.layers,this.add(o);const l=new Ui(Ta,Ca,t,e);l.layers=this.layers,this.add(l);const c=new Ui(Ta,Ca,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===ir)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Co)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class qo extends ni{constructor(t,e,n,i,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Oe,super(t,e,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class tp extends Us{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new qo(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new zr(5,5,5),r=new Bs({name:"CubemapFromEquirect",uniforms:Ea(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Tt,blending:Ce});r.uniforms.tEquirect.value=e;const a=new pi(i,r),o=e.minFilter;return e.minFilter===ln&&(e.minFilter=ve),new $d(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const Ac=new R,ep=new R,np=new Le;class kr{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ac.subVectors(n,e).cross(ep.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ac),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||np.getNormalMatrix(t),i=this.coplanarPoint(Ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vr=new Qi,Yo=new R;class Zo{constructor(t=new kr,e=new kr,n=new kr,i=new kr,r=new kr,a=new kr){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ir){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],l=i[3],c=i[4],h=i[5],u=i[6],f=i[7],d=i[8],m=i[9],x=i[10],g=i[11],p=i[12],M=i[13],_=i[14],S=i[15];if(n[0].setComponents(l-r,f-c,g-d,S-p).normalize(),n[1].setComponents(l+r,f+c,g+d,S+p).normalize(),n[2].setComponents(l+a,f+h,g+m,S+M).normalize(),n[3].setComponents(l-a,f-h,g-m,S-M).normalize(),n[4].setComponents(l-o,f-u,g-x,S-_).normalize(),e===ir)n[5].setComponents(l+o,f+u,g+x,S+_).normalize();else if(e===Co)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(t){return Vr.center.set(0,0,0),Vr.radius=.7071067811865476,Vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Yo.x=i.normal.x>0?t.max.x:t.min.x,Yo.y=i.normal.y>0?t.max.y:t.min.y,Yo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function su(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ip(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=s.SHORT;else if(c instanceof Uint32Array)d=s.UNSIGNED_INT;else if(c instanceof Int32Array)d=s.INT;else if(c instanceof Int8Array)d=s.BYTE;else if(c instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){const m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){const x=u[d];s.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:i,remove:r,update:a}}class Ra extends Ue{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){const M=p*f-a;for(let _=0;_<c;_++){const S=_*u-r;m.push(S,-M,0),x.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const _=M+c*p,S=M+c*(p+1),U=M+1+c*(p+1),E=M+1+c*p;d.push(_,S,E),d.push(S,U,E)}this.setIndex(d),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ra(t.width,t.height,t.widthSegments,t.heightSegments)}}var sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rp=`#ifdef USE_ALPHAHASH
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
#endif`,ap=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hp=`#ifdef USE_AOMAP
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
#endif`,up=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,_p=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tp=`#define PI 3.141592653589793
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
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Up="gl_FragColor = linearToOutputTexel( gl_FragColor );",Np=`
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
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kp=`uniform bool receiveShadow;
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
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$p=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,nm=`struct PhysicalMaterial {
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
}`,im=`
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,om=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Am=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Em=`#ifdef USE_NORMALMAP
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
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Im=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Dm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Om=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,Gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ne={alphahash_fragment:sp,alphahash_pars_fragment:rp,alphamap_fragment:ap,alphamap_pars_fragment:op,alphatest_fragment:lp,alphatest_pars_fragment:cp,aomap_fragment:hp,aomap_pars_fragment:up,batching_pars_vertex:fp,batching_vertex:dp,begin_vertex:pp,beginnormal_vertex:mp,bsdfs:gp,iridescence_fragment:xp,bumpmap_pars_fragment:_p,clipping_planes_fragment:vp,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:Mp,clipping_planes_vertex:Sp,color_fragment:bp,color_pars_fragment:wp,color_pars_vertex:Ap,color_vertex:Ep,common:Tp,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Pp,displacementmap_vertex:Ip,emissivemap_fragment:Lp,emissivemap_pars_fragment:Dp,colorspace_fragment:Up,colorspace_pars_fragment:Np,envmap_fragment:Fp,envmap_common_pars_fragment:Op,envmap_pars_fragment:Bp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Jp,envmap_vertex:kp,fog_vertex:Vp,fog_pars_vertex:Hp,fog_fragment:Gp,fog_pars_fragment:Wp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:qp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:Zp,lights_pars_begin:Kp,lights_toon_fragment:Qp,lights_toon_pars_fragment:jp,lights_phong_fragment:$p,lights_phong_pars_fragment:tm,lights_physical_fragment:em,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:rm,logdepthbuf_fragment:am,logdepthbuf_pars_fragment:om,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:hm,map_pars_fragment:um,map_particle_fragment:fm,map_particle_pars_fragment:dm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:xm,morphnormal_vertex:_m,morphtarget_pars_vertex:vm,morphtarget_vertex:ym,normal_fragment_begin:Mm,normal_fragment_maps:Sm,normal_pars_fragment:bm,normal_pars_vertex:wm,normal_vertex:Am,normalmap_pars_fragment:Em,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Rm,iridescence_pars_fragment:Pm,opaque_fragment:Im,packing:Lm,premultiplied_alpha_fragment:Dm,project_vertex:Um,dithering_fragment:Nm,dithering_pars_fragment:Fm,roughnessmap_fragment:Om,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:zm,shadowmap_pars_vertex:km,shadowmap_vertex:Vm,shadowmask_pars_fragment:Hm,skinbase_vertex:Gm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:qm,specularmap_fragment:Ym,specularmap_pars_fragment:Zm,tonemapping_fragment:Km,tonemapping_pars_fragment:Jm,transmission_fragment:Qm,transmission_pars_fragment:jm,uv_pars_fragment:$m,uv_pars_vertex:t0,uv_vertex:e0,worldpos_vertex:n0,background_vert:`varying vec2 vUv;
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
}`},Ct={common:{diffuse:{value:new Dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Dt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},qs={basic:{uniforms:$i([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:Ne.meshbasic_vert,fragmentShader:Ne.meshbasic_frag},lambert:{uniforms:$i([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Ne.meshlambert_vert,fragmentShader:Ne.meshlambert_frag},phong:{uniforms:$i([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Dt(0)},specular:{value:new Dt(1118481)},shininess:{value:30}}]),vertexShader:Ne.meshphong_vert,fragmentShader:Ne.meshphong_frag},standard:{uniforms:$i([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag},toon:{uniforms:$i([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Dt(0)}}]),vertexShader:Ne.meshtoon_vert,fragmentShader:Ne.meshtoon_frag},matcap:{uniforms:$i([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:Ne.meshmatcap_vert,fragmentShader:Ne.meshmatcap_frag},points:{uniforms:$i([Ct.points,Ct.fog]),vertexShader:Ne.points_vert,fragmentShader:Ne.points_frag},dashed:{uniforms:$i([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ne.linedashed_vert,fragmentShader:Ne.linedashed_frag},depth:{uniforms:$i([Ct.common,Ct.displacementmap]),vertexShader:Ne.depth_vert,fragmentShader:Ne.depth_frag},normal:{uniforms:$i([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:Ne.meshnormal_vert,fragmentShader:Ne.meshnormal_frag},sprite:{uniforms:$i([Ct.sprite,Ct.fog]),vertexShader:Ne.sprite_vert,fragmentShader:Ne.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ne.background_vert,fragmentShader:Ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ne.backgroundCube_vert,fragmentShader:Ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ne.cube_vert,fragmentShader:Ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ne.equirect_vert,fragmentShader:Ne.equirect_frag},distanceRGBA:{uniforms:$i([Ct.common,Ct.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ne.distanceRGBA_vert,fragmentShader:Ne.distanceRGBA_frag},shadow:{uniforms:$i([Ct.lights,Ct.fog,{color:{value:new Dt(0)},opacity:{value:1}}]),vertexShader:Ne.shadow_vert,fragmentShader:Ne.shadow_frag}};qs.physical={uniforms:$i([qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Dt(0)},specularColor:{value:new Dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ne.meshphysical_vert,fragmentShader:Ne.meshphysical_frag};const Ko={r:0,b:0,g:0},Hr=new Ms,i0=new fe;function s0(s,t,e,n,i,r,a){const o=new Dt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function m(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?e:t).get(_)),_}function x(M){let _=!1;const S=m(M);S===null?p(o,l):S&&S.isColor&&(p(S,1),_=!0);const U=s.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(M,_){const S=m(_);S&&(S.isCubeTexture||S.mapping===jn)?(h===void 0&&(h=new pi(new zr(1,1,1),new Bs({name:"BackgroundCubeMaterial",uniforms:Ea(qs.backgroundCube.uniforms),vertexShader:qs.backgroundCube.vertexShader,fragmentShader:qs.backgroundCube.fragmentShader,side:Tt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Hr.copy(_.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(i0.makeRotationFromEuler(Hr)),h.material.toneMapped=cn.getTransfer(S.colorSpace)!==I,(u!==S||f!==S.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new pi(new Ra(2,2),new Bs({name:"BackgroundMaterial",uniforms:Ea(qs.background.uniforms),vertexShader:qs.background.vertexShader,fragmentShader:qs.background.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=cn.getTransfer(S.colorSpace)!==I,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||f!==S.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,u=S,f=S.version,d=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(Ko,eu(s)),n.buffers.color.setClear(Ko.r,Ko.g,Ko.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:x,addToRenderList:g}}function r0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(y,w,Y,X,K){let ut=!1;const W=u(X,Y,w);r!==W&&(r=W,c(r.object)),ut=d(y,X,Y,K),ut&&m(y,X,Y,K),K!==null&&t.update(K,s.ELEMENT_ARRAY_BUFFER),(ut||a)&&(a=!1,S(y,w,Y,X),K!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,w,Y){const X=Y.wireframe===!0;let K=n[y.id];K===void 0&&(K={},n[y.id]=K);let ut=K[w.id];ut===void 0&&(ut={},K[w.id]=ut);let W=ut[X];return W===void 0&&(W=f(l()),ut[X]=W),W}function f(y){const w=[],Y=[],X=[];for(let K=0;K<e;K++)w[K]=0,Y[K]=0,X[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:Y,attributeDivisors:X,object:y,attributes:{},index:null}}function d(y,w,Y,X){const K=r.attributes,ut=w.attributes;let W=0;const mt=Y.getAttributes();for(const et in mt)if(mt[et].location>=0){const Ot=K[et];let Bt=ut[et];if(Bt===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(Bt=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(Bt=y.instanceColor)),Ot===void 0||Ot.attribute!==Bt||Bt&&Ot.data!==Bt.data)return!0;W++}return r.attributesNum!==W||r.index!==X}function m(y,w,Y,X){const K={},ut=w.attributes;let W=0;const mt=Y.getAttributes();for(const et in mt)if(mt[et].location>=0){let Ot=ut[et];Ot===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(Ot=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(Ot=y.instanceColor));const Bt={};Bt.attribute=Ot,Ot&&Ot.data&&(Bt.data=Ot.data),K[et]=Bt,W++}r.attributes=K,r.attributesNum=W,r.index=X}function x(){const y=r.newAttributes;for(let w=0,Y=y.length;w<Y;w++)y[w]=0}function g(y){p(y,0)}function p(y,w){const Y=r.newAttributes,X=r.enabledAttributes,K=r.attributeDivisors;Y[y]=1,X[y]===0&&(s.enableVertexAttribArray(y),X[y]=1),K[y]!==w&&(s.vertexAttribDivisor(y,w),K[y]=w)}function M(){const y=r.newAttributes,w=r.enabledAttributes;for(let Y=0,X=w.length;Y<X;Y++)w[Y]!==y[Y]&&(s.disableVertexAttribArray(Y),w[Y]=0)}function _(y,w,Y,X,K,ut,W){W===!0?s.vertexAttribIPointer(y,w,Y,K,ut):s.vertexAttribPointer(y,w,Y,X,K,ut)}function S(y,w,Y,X){x();const K=X.attributes,ut=Y.getAttributes(),W=w.defaultAttributeValues;for(const mt in ut){const et=ut[mt];if(et.location>=0){let Ut=K[mt];if(Ut===void 0&&(mt==="instanceMatrix"&&y.instanceMatrix&&(Ut=y.instanceMatrix),mt==="instanceColor"&&y.instanceColor&&(Ut=y.instanceColor)),Ut!==void 0){const Ot=Ut.normalized,Bt=Ut.itemSize,Xe=t.get(Ut);if(Xe===void 0)continue;const sn=Xe.buffer,it=Xe.type,gt=Xe.bytesPerElement,Jt=it===s.INT||it===s.UNSIGNED_INT||Ut.gpuType===_i;if(Ut.isInterleavedBufferAttribute){const Pt=Ut.data,me=Pt.stride,de=Ut.offset;if(Pt.isInstancedInterleavedBuffer){for(let Te=0;Te<et.locationSize;Te++)p(et.location+Te,Pt.meshPerAttribute);y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let Te=0;Te<et.locationSize;Te++)g(et.location+Te);s.bindBuffer(s.ARRAY_BUFFER,sn);for(let Te=0;Te<et.locationSize;Te++)_(et.location+Te,Bt/et.locationSize,it,Ot,me*gt,(de+Bt/et.locationSize*Te)*gt,Jt)}else{if(Ut.isInstancedBufferAttribute){for(let Pt=0;Pt<et.locationSize;Pt++)p(et.location+Pt,Ut.meshPerAttribute);y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let Pt=0;Pt<et.locationSize;Pt++)g(et.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,sn);for(let Pt=0;Pt<et.locationSize;Pt++)_(et.location+Pt,Bt/et.locationSize,it,Ot,Bt*gt,Bt/et.locationSize*Pt*gt,Jt)}}else if(W!==void 0){const Ot=W[mt];if(Ot!==void 0)switch(Ot.length){case 2:s.vertexAttrib2fv(et.location,Ot);break;case 3:s.vertexAttrib3fv(et.location,Ot);break;case 4:s.vertexAttrib4fv(et.location,Ot);break;default:s.vertexAttrib1fv(et.location,Ot)}}}}M()}function U(){D();for(const y in n){const w=n[y];for(const Y in w){const X=w[Y];for(const K in X)h(X[K].object),delete X[K];delete w[Y]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const w=n[y.id];for(const Y in w){const X=w[Y];for(const K in X)h(X[K].object),delete X[K];delete w[Y]}delete n[y.id]}function T(y){for(const w in n){const Y=n[w];if(Y[y.id]===void 0)continue;const X=Y[y.id];for(const K in X)h(X[K].object),delete X[K];delete Y[y.id]}}function D(){Z(),a=!0,r!==i&&(r=i,c(r.object))}function Z(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:Z,dispose:U,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:M}}function a0(s,t,e){let n;function i(c){n=c}function r(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<c.length;m++)a(c[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x];for(let x=0;x<f.length;x++)e.update(m,n,f[x])}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function o0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(T){return!(T!==qt&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const D=T===Oi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==re&&n.convert(T)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==hi&&!D)}function l(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){const T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}const d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),S=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:U,maxSamples:E}}function l0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new kr,o=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||i;return i=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):c();else{const M=r?0:n,_=M*4;let S=p.clippingState||null;l.value=S,S=h(m,f,_,d);for(let U=0;U!==_;++U)S[U]=e[U];p.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const p=d+x*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,S=d;_!==x;++_,S+=4)a.copy(u[_]).applyMatrix4(M,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function c0(s){let t=new WeakMap;function e(a,o){return o===xi?a.mapping=Oe:o===an&&(a.mapping=We),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===xi||o===an)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new tp(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",i),e(c.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ec extends wc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Pa=4,ru=[.125,.215,.35,.446,.526,.582],Gr=20,Tc=new Ec,au=new Dt;let Cc=null,Rc=0,Pc=0,Ic=!1;const Wr=(1+Math.sqrt(5))/2,Ia=1/Wr,ou=[new R(-Wr,Ia,0),new R(Wr,Ia,0),new R(-Ia,0,Wr),new R(Ia,0,Wr),new R(0,Wr,-Ia),new R(0,Wr,Ia),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class lu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cc,Rc,Pc),this._renderer.xr.enabled=Ic,t.scissorTest=!1,Jo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Oe||t.mapping===We?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cc=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Pc=this._renderer.getActiveMipmapLevel(),Ic=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ve,minFilter:ve,generateMipmaps:!1,type:Oi,format:qt,colorSpace:Ws,depthBuffer:!1},i=cu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=cu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h0(r)),this._blurMaterial=u0(r,t,e)}return i}_compileMaterial(t){const e=new pi(this._lodPlanes[0],t);this._renderer.compile(e,Tc)}_sceneToCubeUV(t,e,n,i){const o=new Ui(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(au),h.toneMapping=Tn,h.autoClear=!1;const d=new Sr({name:"PMREM.Background",side:Tt,depthWrite:!1,depthTest:!1}),m=new pi(new zr,d);let x=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,x=!0):(d.color.copy(au),x=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const _=this._cubeSize;Jo(i,M*_,p>2?_:0,_,_),h.setRenderTarget(i),x&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Oe||t.mapping===We;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new pi(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Jo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Tc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ou[(i-r-1)%ou.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new pi(this._lodPlanes[i],c),f=c.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Gr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Gr;g>Gr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gr}`);const p=[];let M=0;for(let T=0;T<Gr;++T){const D=T/x,Z=Math.exp(-D*D/2);p.push(Z),T===0?M+=Z:T<g&&(M+=2*Z)}for(let T=0;T<p.length;T++)p[T]=p[T]/M;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;const S=this._sizeLods[i],U=3*S*(i>_-Pa?i-_+Pa:0),E=4*(this._cubeSize-S);Jo(e,U,E,3*S,2*S),l.setRenderTarget(e),l.render(u,Tc)}}function h0(s){const t=[],e=[],n=[];let i=s;const r=s-Pa+1+ru.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let l=1/o;a>s-Pa?l=ru[a-s+Pa-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,M=new Float32Array(x*m*d),_=new Float32Array(g*m*d),S=new Float32Array(p*m*d);for(let E=0;E<d;E++){const T=E%3*2/3-1,D=E>2?0:-1,Z=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];M.set(Z,x*m*E),_.set(f,g*m*E);const y=[E,E,E,E,E,E];S.set(y,p*m*E)}const U=new Ue;U.setAttribute("position",new wn(M,x)),U.setAttribute("uv",new wn(_,g)),U.setAttribute("faceIndex",new wn(S,p)),t.push(U),i>Pa&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function cu(s,t,e){const n=new Us(s,t,e);return n.texture.mapping=jn,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Jo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function u0(s,t,e){const n=new Float32Array(Gr),i=new R(0,1,0);return new Bs({name:"SphericalGaussianBlur",defines:{n:Gr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Ce,depthTest:!1,depthWrite:!1})}function hu(){return new Bs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lc(),fragmentShader:`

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
		`,blending:Ce,depthTest:!1,depthWrite:!1})}function uu(){return new Bs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ce,depthTest:!1,depthWrite:!1})}function Lc(){return`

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
	`}function f0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===xi||l===an,h=l===Oe||l===We;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new lu(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&i(d)?(e===null&&(e=new lu(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function d0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Ro("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function p0(s,t,e,n){const i={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)t.remove(x[g])}f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const m in f)t.update(f[m],s.ARRAY_BUFFER);const d=u.morphAttributes;for(const m in d){const x=d[m];for(let g=0,p=x.length;g<p;g++)t.update(x[g],s.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,m=u.attributes.position;let x=0;if(d!==null){const M=d.array;x=d.version;for(let _=0,S=M.length;_<S;_+=3){const U=M[_+0],E=M[_+1],T=M[_+2];f.push(U,E,E,T,T,U)}}else if(m!==void 0){const M=m.array;x=m.version;for(let _=0,S=M.length/3-1;_<S;_+=3){const U=_+0,E=_+1,T=_+2;f.push(U,E,E,T,T,U)}}else return;const g=new(Nh(f)?Qh:Jh)(f,1);g.version=x;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function m0(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function h(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function u(f,d,m,x){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,m);let p=0;for(let M=0;M<m;M++)p+=d[M];for(let M=0;M<x.length;M++)e.update(p,n,x[M])}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function g0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function x0(s,t,e){const n=new WeakMap,i=new je;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let Z=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",Z)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let S=o.attributes.position.count*_,U=1;S>t.maxTextureSize&&(U=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const E=new Float32Array(S*U*4*u),T=new rc(E,S,U,u);T.type=hi,T.needsUpdate=!0;const D=_*4;for(let y=0;y<u;y++){const w=g[y],Y=p[y],X=M[y],K=S*U*4*y;for(let ut=0;ut<w.count;ut++){const W=ut*D;d===!0&&(i.fromBufferAttribute(w,ut),E[K+W+0]=i.x,E[K+W+1]=i.y,E[K+W+2]=i.z,E[K+W+3]=0),m===!0&&(i.fromBufferAttribute(Y,ut),E[K+W+4]=i.x,E[K+W+5]=i.y,E[K+W+6]=i.z,E[K+W+7]=0),x===!0&&(i.fromBufferAttribute(X,ut),E[K+W+8]=i.x,E[K+W+9]=i.y,E[K+W+10]=i.z,E[K+W+11]=X.itemSize===4?i.w:1)}}f={count:u,texture:T,size:new at(S,U)},n.set(o,f),o.addEventListener("dispose",Z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];const m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function _0(s,t,e,n){let i=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function a(){i=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class fu extends ni{constructor(t,e,n,i,r,a,o,l,c,h=xe){if(h!==xe&&h!==Sn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===xe&&(n=Ye),n===void 0&&h===Sn&&(n=ui),super(null,i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:on,this.minFilter=l!==void 0?l:on,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const du=new ni,pu=new fu(1,1),mu=new rc,gu=new zh,xu=new qo,_u=[],vu=[],yu=new Float32Array(16),Mu=new Float32Array(9),Su=new Float32Array(4);function La(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=_u[i];if(r===void 0&&(r=new Float32Array(i),_u[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Mi(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Si(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Qo(s,t){let e=vu[t];e===void 0&&(e=new Int32Array(t),vu[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function v0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function y0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mi(e,t))return;s.uniform2fv(this.addr,t),Si(e,t)}}function M0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mi(e,t))return;s.uniform3fv(this.addr,t),Si(e,t)}}function S0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mi(e,t))return;s.uniform4fv(this.addr,t),Si(e,t)}}function b0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mi(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Si(e,t)}else{if(Mi(e,n))return;Su.set(n),s.uniformMatrix2fv(this.addr,!1,Su),Si(e,n)}}function w0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mi(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Si(e,t)}else{if(Mi(e,n))return;Mu.set(n),s.uniformMatrix3fv(this.addr,!1,Mu),Si(e,n)}}function A0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mi(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Si(e,t)}else{if(Mi(e,n))return;yu.set(n),s.uniformMatrix4fv(this.addr,!1,yu),Si(e,n)}}function E0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function T0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mi(e,t))return;s.uniform2iv(this.addr,t),Si(e,t)}}function C0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mi(e,t))return;s.uniform3iv(this.addr,t),Si(e,t)}}function R0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mi(e,t))return;s.uniform4iv(this.addr,t),Si(e,t)}}function P0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function I0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mi(e,t))return;s.uniform2uiv(this.addr,t),Si(e,t)}}function L0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mi(e,t))return;s.uniform3uiv(this.addr,t),Si(e,t)}}function D0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mi(e,t))return;s.uniform4uiv(this.addr,t),Si(e,t)}}function U0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(pu.compareFunction=os,r=pu):r=du,e.setTexture2D(t||r,i)}function N0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||gu,i)}function F0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xu,i)}function O0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mu,i)}function B0(s){switch(s){case 5126:return v0;case 35664:return y0;case 35665:return M0;case 35666:return S0;case 35674:return b0;case 35675:return w0;case 35676:return A0;case 5124:case 35670:return E0;case 35667:case 35671:return T0;case 35668:case 35672:return C0;case 35669:case 35673:return R0;case 5125:return P0;case 36294:return I0;case 36295:return L0;case 36296:return D0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}function z0(s,t){s.uniform1fv(this.addr,t)}function k0(s,t){const e=La(t,this.size,2);s.uniform2fv(this.addr,e)}function V0(s,t){const e=La(t,this.size,3);s.uniform3fv(this.addr,e)}function H0(s,t){const e=La(t,this.size,4);s.uniform4fv(this.addr,e)}function G0(s,t){const e=La(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function W0(s,t){const e=La(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function X0(s,t){const e=La(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function q0(s,t){s.uniform1iv(this.addr,t)}function Y0(s,t){s.uniform2iv(this.addr,t)}function Z0(s,t){s.uniform3iv(this.addr,t)}function K0(s,t){s.uniform4iv(this.addr,t)}function J0(s,t){s.uniform1uiv(this.addr,t)}function Q0(s,t){s.uniform2uiv(this.addr,t)}function j0(s,t){s.uniform3uiv(this.addr,t)}function $0(s,t){s.uniform4uiv(this.addr,t)}function tg(s,t,e){const n=this.cache,i=t.length,r=Qo(e,i);Mi(n,r)||(s.uniform1iv(this.addr,r),Si(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||du,r[a])}function eg(s,t,e){const n=this.cache,i=t.length,r=Qo(e,i);Mi(n,r)||(s.uniform1iv(this.addr,r),Si(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||gu,r[a])}function ng(s,t,e){const n=this.cache,i=t.length,r=Qo(e,i);Mi(n,r)||(s.uniform1iv(this.addr,r),Si(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||xu,r[a])}function ig(s,t,e){const n=this.cache,i=t.length,r=Qo(e,i);Mi(n,r)||(s.uniform1iv(this.addr,r),Si(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||mu,r[a])}function sg(s){switch(s){case 5126:return z0;case 35664:return k0;case 35665:return V0;case 35666:return H0;case 35674:return G0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return q0;case 35667:case 35671:return Y0;case 35668:case 35672:return Z0;case 35669:case 35673:return K0;case 5125:return J0;case 36294:return Q0;case 36295:return j0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}class rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=B0(e.type)}}class ag{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sg(e.type)}}class og{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Dc=/(\w+)(\])?(\[|\.)?/g;function bu(s,t){s.seq.push(t),s.map[t.id]=t}function lg(s,t,e){const n=s.name,i=n.length;for(Dc.lastIndex=0;;){const r=Dc.exec(n),a=Dc.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===i){bu(e,c===void 0?new rg(o,s,t):new ag(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new og(o),bu(e,u)),e=u}}}class jo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);lg(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function wu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const cg=37297;let hg=0;function ug(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function fg(s){const t=cn.getPrimaries(cn.workingColorSpace),e=cn.getPrimaries(s);let n;switch(t===e?n="":t===F&&e===O?n="LinearDisplayP3ToLinearSRGB":t===O&&e===F&&(n="LinearSRGBToLinearDisplayP3"),s){case Ws:case v:return[n,"LinearTransferOETF"];case Ki:case qa:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Au(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+ug(s.getShaderSource(t),a)}else return i}function dg(s,t){const e=fg(t);return`vec4 ${s}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function pg(s,t){let e;switch(t){case Ts:e="Linear";break;case ps:e="Reinhard";break;case ci:e="Cineon";break;case St:e="ACESFilmic";break;case se:e="AgX";break;case Lt:e="Neutral";break;case Zt:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $o=new R;function mg(){cn.getLuminanceCoefficients($o);const s=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function xg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function _g(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function so(s){return s!==""}function Eu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(s){return s.replace(vg,Mg)}const yg=new Map;function Mg(s,t){let e=Ne[t];if(e===void 0){const n=yg.get(t);if(n!==void 0)e=Ne[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uc(e)}const Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cu(s){return s.replace(Sg,bg)}function bg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ru(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function wg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===It?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ai?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===be&&(t="SHADOWMAP_TYPE_VSM"),t}function Ag(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Oe:case We:t="ENVMAP_TYPE_CUBE";break;case jn:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Eg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case We:t="ENVMAP_MODE_REFRACTION";break}return t}function Tg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yn:t="ENVMAP_BLENDING_MULTIPLY";break;case Mn:t="ENVMAP_BLENDING_MIX";break;case li:t="ENVMAP_BLENDING_ADD";break}return t}function Cg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rg(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=wg(e),c=Ag(e),h=Eg(e),u=Tg(e),f=Cg(e),d=gg(e),m=xg(r),x=i.createProgram();let g,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(so).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(so).join(`
`),p.length>0&&(p+=`
`)):(g=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),p=[Ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Tn?"#define TONE_MAPPING":"",e.toneMapping!==Tn?Ne.tonemapping_pars_fragment:"",e.toneMapping!==Tn?pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ne.colorspace_pars_fragment,dg("linearToOutputTexel",e.outputColorSpace),mg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(so).join(`
`)),a=Uc(a),a=Eu(a,e),a=Tu(a,e),o=Uc(o),o=Eu(o,e),o=Tu(o,e),a=Cu(a),o=Cu(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=M+g+a,S=M+p+o,U=wu(i,i.VERTEX_SHADER,_),E=wu(i,i.FRAGMENT_SHADER,S);i.attachShader(x,U),i.attachShader(x,E),e.index0AttributeName!==void 0?i.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function T(w){if(s.debug.checkShaderErrors){const Y=i.getProgramInfoLog(x).trim(),X=i.getShaderInfoLog(U).trim(),K=i.getShaderInfoLog(E).trim();let ut=!0,W=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(ut=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,U,E);else{const mt=Au(i,U,"vertex"),et=Au(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+Y+`
`+mt+`
`+et)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(X===""||K==="")&&(W=!1);W&&(w.diagnostics={runnable:ut,programLog:Y,vertexShader:{log:X,prefix:g},fragmentShader:{log:K,prefix:p}})}i.deleteShader(U),i.deleteShader(E),D=new jo(i,x),Z=_g(i,x)}let D;this.getUniforms=function(){return D===void 0&&T(this),D};let Z;this.getAttributes=function(){return Z===void 0&&T(this),Z};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(x,cg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hg++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=E,this}let Pg=0;class Ig{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lg(t),e.set(t,n)),n}}class Lg{constructor(t){this.id=Pg++,this.code=t,this.usedTimes=0}}function Dg(s,t,e,n,i,r,a){const o=new fc,l=new Ig,c=new Set,h=[],u=i.logarithmicDepthBuffer,f=i.reverseDepthBuffer,d=i.vertexTextures;let m=i.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,w,Y,X,K){const ut=X.fog,W=K.geometry,mt=y.isMeshStandardMaterial?X.environment:null,et=(y.isMeshStandardMaterial?e:t).get(y.envMap||mt),Ut=et&&et.mapping===jn?et.image.height:null,Ot=x[y.type];y.precision!==null&&(m=i.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const Bt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Xe=Bt!==void 0?Bt.length:0;let sn=0;W.morphAttributes.position!==void 0&&(sn=1),W.morphAttributes.normal!==void 0&&(sn=2),W.morphAttributes.color!==void 0&&(sn=3);let it,gt,Jt,Pt;if(Ot){const ds=qs[Ot];it=ds.vertexShader,gt=ds.fragmentShader}else it=y.vertexShader,gt=y.fragmentShader,l.update(y),Jt=l.getVertexShaderID(y),Pt=l.getFragmentShaderID(y);const me=s.getRenderTarget(),de=K.isInstancedMesh===!0,Te=K.isBatchedMesh===!0,Ve=!!y.map,lt=!!y.matcap,P=!!et,wt=!!y.aoMap,bt=!!y.lightMap,pt=!!y.bumpMap,Et=!!y.normalMap,oe=!!y.displacementMap,zt=!!y.emissiveMap,C=!!y.metalnessMap,b=!!y.roughnessMap,H=y.anisotropy>0,st=y.clearcoat>0,ct=y.dispersion>0,rt=y.iridescence>0,ne=y.sheen>0,Rt=y.transmission>0,Wt=H&&!!y.anisotropyMap,Ze=st&&!!y.clearcoatMap,xt=st&&!!y.clearcoatNormalMap,Xt=st&&!!y.clearcoatRoughnessMap,Me=rt&&!!y.iridescenceMap,Se=rt&&!!y.iridescenceThicknessMap,Qt=ne&&!!y.sheenColorMap,Ke=ne&&!!y.sheenRoughnessMap,Pe=!!y.specularMap,Rn=!!y.specularColorMap,B=!!y.specularIntensityMap,kt=Rt&&!!y.transmissionMap,tt=Rt&&!!y.thicknessMap,ht=!!y.gradientMap,Nt=!!y.alphaMap,Vt=y.alphaTest>0,tn=!!y.alphaHash,mi=!!y.extensions;let fs=Tn;y.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(fs=s.toneMapping);const hn={shaderID:Ot,shaderType:y.type,shaderName:y.name,vertexShader:it,fragmentShader:gt,defines:y.defines,customVertexShaderID:Jt,customFragmentShaderID:Pt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Te,batchingColor:Te&&K._colorsTexture!==null,instancing:de,instancingColor:de&&K.instanceColor!==null,instancingMorph:de&&K.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:me===null?s.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Ws,alphaToCoverage:!!y.alphaToCoverage,map:Ve,matcap:lt,envMap:P,envMapMode:P&&et.mapping,envMapCubeUVHeight:Ut,aoMap:wt,lightMap:bt,bumpMap:pt,normalMap:Et,displacementMap:d&&oe,emissiveMap:zt,normalMapObjectSpace:Et&&y.normalMapType===Jl,normalMapTangentSpace:Et&&y.normalMapType===Gs,metalnessMap:C,roughnessMap:b,anisotropy:H,anisotropyMap:Wt,clearcoat:st,clearcoatMap:Ze,clearcoatNormalMap:xt,clearcoatRoughnessMap:Xt,dispersion:ct,iridescence:rt,iridescenceMap:Me,iridescenceThicknessMap:Se,sheen:ne,sheenColorMap:Qt,sheenRoughnessMap:Ke,specularMap:Pe,specularColorMap:Rn,specularIntensityMap:B,transmission:Rt,transmissionMap:kt,thicknessMap:tt,gradientMap:ht,opaque:y.transparent===!1&&y.blending===Ie&&y.alphaToCoverage===!1,alphaMap:Nt,alphaTest:Vt,alphaHash:tn,combine:y.combine,mapUv:Ve&&g(y.map.channel),aoMapUv:wt&&g(y.aoMap.channel),lightMapUv:bt&&g(y.lightMap.channel),bumpMapUv:pt&&g(y.bumpMap.channel),normalMapUv:Et&&g(y.normalMap.channel),displacementMapUv:oe&&g(y.displacementMap.channel),emissiveMapUv:zt&&g(y.emissiveMap.channel),metalnessMapUv:C&&g(y.metalnessMap.channel),roughnessMapUv:b&&g(y.roughnessMap.channel),anisotropyMapUv:Wt&&g(y.anisotropyMap.channel),clearcoatMapUv:Ze&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:xt&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Qt&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&g(y.sheenRoughnessMap.channel),specularMapUv:Pe&&g(y.specularMap.channel),specularColorMapUv:Rn&&g(y.specularColorMap.channel),specularIntensityMapUv:B&&g(y.specularIntensityMap.channel),transmissionMapUv:kt&&g(y.transmissionMap.channel),thicknessMapUv:tt&&g(y.thicknessMap.channel),alphaMapUv:Nt&&g(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Et||H),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!W.attributes.uv&&(Ve||Nt),fog:!!ut,useFog:y.fog===!0,fogExp2:!!ut&&ut.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:K.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Xe,morphTextureStride:sn,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&Y.length>0,shadowMapType:s.shadowMap.type,toneMapping:fs,decodeVideoTexture:Ve&&y.map.isVideoTexture===!0&&cn.getTransfer(y.map.colorSpace)===I,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===we,flipSided:y.side===Tt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:mi&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mi&&y.extensions.multiDraw===!0||Te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return hn.vertexUv1s=c.has(1),hn.vertexUv2s=c.has(2),hn.vertexUv3s=c.has(3),c.clear(),hn}function M(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const Y in y.defines)w.push(Y),w.push(y.defines[Y]);return y.isRawShaderMaterial===!1&&(_(w,y),S(w,y),w.push(s.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function _(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function S(y,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.alphaToCoverage&&o.enable(20),y.push(o.mask)}function U(y){const w=x[y.type];let Y;if(w){const X=qs[w];Y=Jd.clone(X.uniforms)}else Y=y.uniforms;return Y}function E(y,w){let Y;for(let X=0,K=h.length;X<K;X++){const ut=h[X];if(ut.cacheKey===w){Y=ut,++Y.usedTimes;break}}return Y===void 0&&(Y=new Rg(s,w,y,r),h.push(Y)),Y}function T(y){if(--y.usedTimes===0){const w=h.indexOf(y);h[w]=h[h.length-1],h.pop(),y.destroy()}}function D(y){l.remove(y)}function Z(){l.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:U,acquireProgram:E,releaseProgram:T,releaseShaderCache:D,programs:h,dispose:Z}}function Ug(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ng(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Pu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Iu(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,f,d,m,x,g){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},s[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),t++,p}function o(u,f,d,m,x,g){const p=a(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function l(u,f,d,m,x,g){const p=a(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Ng),n.length>1&&n.sort(f||Pu),i.length>1&&i.sort(f||Pu)}function h(){for(let u=t,f=s.length;u<f;u++){const d=s[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:h,sort:c}}function Fg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Iu,s.set(n,[a])):i>=r.length?(a=new Iu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Og(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Dt};break;case"SpotLight":e={position:new R,direction:new R,color:new Dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Dt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Dt,groundColor:new Dt};break;case"RectAreaLight":e={color:new Dt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function Bg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let zg=0;function kg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vg(s){const t=new Og,e=Bg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const i=new R,r=new fe,a=new fe;function o(c){let h=0,u=0,f=0;for(let Z=0;Z<9;Z++)n.probe[Z].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,M=0,_=0,S=0,U=0,E=0,T=0;c.sort(kg);for(let Z=0,y=c.length;Z<y;Z++){const w=c[Z],Y=w.color,X=w.intensity,K=w.distance,ut=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=Y.r*X,u+=Y.g*X,f+=Y.b*X;else if(w.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(w.sh.coefficients[W],X);T++}else if(w.isDirectionalLight){const W=t.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const mt=w.shadow,et=e.get(w);et.shadowIntensity=mt.intensity,et.shadowBias=mt.bias,et.shadowNormalBias=mt.normalBias,et.shadowRadius=mt.radius,et.shadowMapSize=mt.mapSize,n.directionalShadow[d]=et,n.directionalShadowMap[d]=ut,n.directionalShadowMatrix[d]=w.shadow.matrix,M++}n.directional[d]=W,d++}else if(w.isSpotLight){const W=t.get(w);W.position.setFromMatrixPosition(w.matrixWorld),W.color.copy(Y).multiplyScalar(X),W.distance=K,W.coneCos=Math.cos(w.angle),W.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),W.decay=w.decay,n.spot[x]=W;const mt=w.shadow;if(w.map&&(n.spotLightMap[U]=w.map,U++,mt.updateMatrices(w),w.castShadow&&E++),n.spotLightMatrix[x]=mt.matrix,w.castShadow){const et=e.get(w);et.shadowIntensity=mt.intensity,et.shadowBias=mt.bias,et.shadowNormalBias=mt.normalBias,et.shadowRadius=mt.radius,et.shadowMapSize=mt.mapSize,n.spotShadow[x]=et,n.spotShadowMap[x]=ut,S++}x++}else if(w.isRectAreaLight){const W=t.get(w);W.color.copy(Y).multiplyScalar(X),W.halfWidth.set(w.width*.5,0,0),W.halfHeight.set(0,w.height*.5,0),n.rectArea[g]=W,g++}else if(w.isPointLight){const W=t.get(w);if(W.color.copy(w.color).multiplyScalar(w.intensity),W.distance=w.distance,W.decay=w.decay,w.castShadow){const mt=w.shadow,et=e.get(w);et.shadowIntensity=mt.intensity,et.shadowBias=mt.bias,et.shadowNormalBias=mt.normalBias,et.shadowRadius=mt.radius,et.shadowMapSize=mt.mapSize,et.shadowCameraNear=mt.camera.near,et.shadowCameraFar=mt.camera.far,n.pointShadow[m]=et,n.pointShadowMap[m]=ut,n.pointShadowMatrix[m]=w.shadow.matrix,_++}n.point[m]=W,m++}else if(w.isHemisphereLight){const W=t.get(w);W.skyColor.copy(w.color).multiplyScalar(X),W.groundColor.copy(w.groundColor).multiplyScalar(X),n.hemi[p]=W,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const D=n.hash;(D.directionalLength!==d||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==_||D.numSpotShadows!==S||D.numSpotMaps!==U||D.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=S+U-E,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,D.directionalLength=d,D.pointLength=m,D.spotLength=x,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=_,D.numSpotShadows=S,D.numSpotMaps=U,D.numLightProbes=T,n.version=zg++)}function l(c,h){let u=0,f=0,d=0,m=0,x=0;const g=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const _=c[p];if(_.isDirectionalLight){const S=n.directional[u];S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),u++}else if(_.isSpotLight){const S=n.spot[d];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(g),d++}else if(_.isRectAreaLight){const S=n.rectArea[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){const S=n.point[f];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const S=n.hemi[x];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function Lu(s){const t=new Vg(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Hg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Lu(s),t.set(i,[o])):r>=a.length?(o=new Lu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class Du extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=la,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Uu extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`;function Xg(s,t,e){let n=new Zo;const i=new at,r=new at,a=new je,o=new Du({depthPacking:wo}),l=new Uu,c={},h=e.maxTextureSize,u={[Fe]:Tt,[Tt]:Fe,[we]:we},f=new Bs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Gg,fragmentShader:Wg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Ue;m.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new pi(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=It;let p=this.type;this.render=function(E,T,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const Z=s.getRenderTarget(),y=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),Y=s.state;Y.setBlending(Ce),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const X=p!==be&&this.type===be,K=p===be&&this.type!==be;for(let ut=0,W=E.length;ut<W;ut++){const mt=E[ut],et=mt.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",mt,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;i.copy(et.mapSize);const Ut=et.getFrameExtents();if(i.multiply(Ut),r.copy(et.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/Ut.x),i.x=r.x*Ut.x,et.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/Ut.y),i.y=r.y*Ut.y,et.mapSize.y=r.y)),et.map===null||X===!0||K===!0){const Bt=this.type!==be?{minFilter:on,magFilter:on}:{};et.map!==null&&et.map.dispose(),et.map=new Us(i.x,i.y,Bt),et.map.texture.name=mt.name+".shadowMap",et.camera.updateProjectionMatrix()}s.setRenderTarget(et.map),s.clear();const Ot=et.getViewportCount();for(let Bt=0;Bt<Ot;Bt++){const Xe=et.getViewport(Bt);a.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),Y.viewport(a),et.updateMatrices(mt,Bt),n=et.getFrustum(),S(T,D,et.camera,mt,this.type)}et.isPointLightShadow!==!0&&this.type===be&&M(et,D),et.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(Z,y,w)};function M(E,T){const D=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Us(i.x,i.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,D,f,x,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,D,d,x,null)}function _(E,T,D,Z){let y=null;const w=D.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)y=w;else if(y=D.isPointLight===!0?l:o,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const Y=y.uuid,X=T.uuid;let K=c[Y];K===void 0&&(K={},c[Y]=K);let ut=K[X];ut===void 0&&(ut=y.clone(),K[X]=ut,T.addEventListener("dispose",U)),y=ut}if(y.visible=T.visible,y.wireframe=T.wireframe,Z===be?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const Y=s.properties.get(y);Y.light=D}return y}function S(E,T,D,Z,y){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===be)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,E.matrixWorld);const X=t.update(E),K=E.material;if(Array.isArray(K)){const ut=X.groups;for(let W=0,mt=ut.length;W<mt;W++){const et=ut[W],Ut=K[et.materialIndex];if(Ut&&Ut.visible){const Ot=_(E,Ut,Z,y);E.onBeforeShadow(s,E,T,D,X,Ot,et),s.renderBufferDirect(D,null,X,Ot,E,et),E.onAfterShadow(s,E,T,D,X,Ot,et)}}}else if(K.visible){const ut=_(E,K,Z,y);E.onBeforeShadow(s,E,T,D,X,ut,null),s.renderBufferDirect(D,null,X,ut,E,null),E.onAfterShadow(s,E,T,D,X,ut,null)}}const Y=E.children;for(let X=0,K=Y.length;X<K;X++)S(Y[X],T,D,Z,y)}function U(E){E.target.removeEventListener("dispose",U);for(const D in c){const Z=c[D],y=E.target.uuid;y in Z&&(Z[y].dispose(),delete Z[y])}}}const qg={[An]:En,[Ci]:Mt,[ce]:nt,[zn]:Ht,[En]:An,[Mt]:Ci,[nt]:ce,[Ht]:zn};function Yg(s){function t(){let B=!1;const kt=new je;let tt=null;const ht=new je(0,0,0,0);return{setMask:function(Nt){tt!==Nt&&!B&&(s.colorMask(Nt,Nt,Nt,Nt),tt=Nt)},setLocked:function(Nt){B=Nt},setClear:function(Nt,Vt,tn,mi,fs){fs===!0&&(Nt*=mi,Vt*=mi,tn*=mi),kt.set(Nt,Vt,tn,mi),ht.equals(kt)===!1&&(s.clearColor(Nt,Vt,tn,mi),ht.copy(kt))},reset:function(){B=!1,tt=null,ht.set(-1,0,0,0)}}}function e(){let B=!1,kt=!1,tt=null,ht=null,Nt=null;return{setReversed:function(Vt){kt=Vt},setTest:function(Vt){Vt?Jt(s.DEPTH_TEST):Pt(s.DEPTH_TEST)},setMask:function(Vt){tt!==Vt&&!B&&(s.depthMask(Vt),tt=Vt)},setFunc:function(Vt){if(kt&&(Vt=qg[Vt]),ht!==Vt){switch(Vt){case An:s.depthFunc(s.NEVER);break;case En:s.depthFunc(s.ALWAYS);break;case Ci:s.depthFunc(s.LESS);break;case zn:s.depthFunc(s.LEQUAL);break;case ce:s.depthFunc(s.EQUAL);break;case Ht:s.depthFunc(s.GEQUAL);break;case Mt:s.depthFunc(s.GREATER);break;case nt:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ht=Vt}},setLocked:function(Vt){B=Vt},setClear:function(Vt){Nt!==Vt&&(s.clearDepth(Vt),Nt=Vt)},reset:function(){B=!1,tt=null,ht=null,Nt=null}}}function n(){let B=!1,kt=null,tt=null,ht=null,Nt=null,Vt=null,tn=null,mi=null,fs=null;return{setTest:function(hn){B||(hn?Jt(s.STENCIL_TEST):Pt(s.STENCIL_TEST))},setMask:function(hn){kt!==hn&&!B&&(s.stencilMask(hn),kt=hn)},setFunc:function(hn,ds,mr){(tt!==hn||ht!==ds||Nt!==mr)&&(s.stencilFunc(hn,ds,mr),tt=hn,ht=ds,Nt=mr)},setOp:function(hn,ds,mr){(Vt!==hn||tn!==ds||mi!==mr)&&(s.stencilOp(hn,ds,mr),Vt=hn,tn=ds,mi=mr)},setLocked:function(hn){B=hn},setClear:function(hn){fs!==hn&&(s.clearStencil(hn),fs=hn)},reset:function(){B=!1,kt=null,tt=null,ht=null,Nt=null,Vt=null,tn=null,mi=null,fs=null}}}const i=new t,r=new e,a=new n,o=new WeakMap,l=new WeakMap;let c={},h={},u=new WeakMap,f=[],d=null,m=!1,x=null,g=null,p=null,M=null,_=null,S=null,U=null,E=new Dt(0,0,0),T=0,D=!1,Z=null,y=null,w=null,Y=null,X=null;const K=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ut=!1,W=0;const mt=s.getParameter(s.VERSION);mt.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(mt)[1]),ut=W>=1):mt.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(mt)[1]),ut=W>=2);let et=null,Ut={};const Ot=s.getParameter(s.SCISSOR_BOX),Bt=s.getParameter(s.VIEWPORT),Xe=new je().fromArray(Ot),sn=new je().fromArray(Bt);function it(B,kt,tt,ht){const Nt=new Uint8Array(4),Vt=s.createTexture();s.bindTexture(B,Vt),s.texParameteri(B,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(B,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let tn=0;tn<tt;tn++)B===s.TEXTURE_3D||B===s.TEXTURE_2D_ARRAY?s.texImage3D(kt,0,s.RGBA,1,1,ht,0,s.RGBA,s.UNSIGNED_BYTE,Nt):s.texImage2D(kt+tn,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Nt);return Vt}const gt={};gt[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),gt[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),gt[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),i.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Jt(s.DEPTH_TEST),r.setFunc(zn),bt(!1),pt(Pn),Jt(s.CULL_FACE),P(Ce);function Jt(B){c[B]!==!0&&(s.enable(B),c[B]=!0)}function Pt(B){c[B]!==!1&&(s.disable(B),c[B]=!1)}function me(B,kt){return h[B]!==kt?(s.bindFramebuffer(B,kt),h[B]=kt,B===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=kt),B===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=kt),!0):!1}function de(B,kt){let tt=f,ht=!1;if(B){tt=u.get(kt),tt===void 0&&(tt=[],u.set(kt,tt));const Nt=B.textures;if(tt.length!==Nt.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let Vt=0,tn=Nt.length;Vt<tn;Vt++)tt[Vt]=s.COLOR_ATTACHMENT0+Vt;tt.length=Nt.length,ht=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,ht=!0);ht&&s.drawBuffers(tt)}function Te(B){return d!==B?(s.useProgram(B),d=B,!0):!1}const Ve={[qe]:s.FUNC_ADD,[he]:s.FUNC_SUBTRACT,[_t]:s.FUNC_REVERSE_SUBTRACT};Ve[Jn]=s.MIN,Ve[Rr]=s.MAX;const lt={[bi]:s.ZERO,[Wn]:s.ONE,[rn]:s.SRC_COLOR,[Ee]:s.SRC_ALPHA,[Qn]:s.SRC_ALPHA_SATURATE,[ke]:s.DST_COLOR,[ot]:s.DST_ALPHA,[Je]:s.ONE_MINUS_SRC_COLOR,[In]:s.ONE_MINUS_SRC_ALPHA,[Xi]:s.ONE_MINUS_DST_COLOR,[Yt]:s.ONE_MINUS_DST_ALPHA,[Ge]:s.CONSTANT_COLOR,[Bn]:s.ONE_MINUS_CONSTANT_COLOR,[ns]:s.CONSTANT_ALPHA,[Xn]:s.ONE_MINUS_CONSTANT_ALPHA};function P(B,kt,tt,ht,Nt,Vt,tn,mi,fs,hn){if(B===Ce){m===!0&&(Pt(s.BLEND),m=!1);return}if(m===!1&&(Jt(s.BLEND),m=!0),B!==Fi){if(B!==x||hn!==D){if((g!==qe||_!==qe)&&(s.blendEquation(s.FUNC_ADD),g=qe,_=qe),hn)switch(B){case Ie:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ks:s.blendFunc(s.ONE,s.ONE);break;case oi:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gi:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Ie:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ks:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case oi:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case gi:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}p=null,M=null,S=null,U=null,E.set(0,0,0),T=0,x=B,D=hn}return}Nt=Nt||kt,Vt=Vt||tt,tn=tn||ht,(kt!==g||Nt!==_)&&(s.blendEquationSeparate(Ve[kt],Ve[Nt]),g=kt,_=Nt),(tt!==p||ht!==M||Vt!==S||tn!==U)&&(s.blendFuncSeparate(lt[tt],lt[ht],lt[Vt],lt[tn]),p=tt,M=ht,S=Vt,U=tn),(mi.equals(E)===!1||fs!==T)&&(s.blendColor(mi.r,mi.g,mi.b,fs),E.copy(mi),T=fs),x=B,D=!1}function wt(B,kt){B.side===we?Pt(s.CULL_FACE):Jt(s.CULL_FACE);let tt=B.side===Tt;kt&&(tt=!tt),bt(tt),B.blending===Ie&&B.transparent===!1?P(Ce):P(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),i.setMask(B.colorWrite);const ht=B.stencilWrite;a.setTest(ht),ht&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),oe(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Jt(s.SAMPLE_ALPHA_TO_COVERAGE):Pt(s.SAMPLE_ALPHA_TO_COVERAGE)}function bt(B){Z!==B&&(B?s.frontFace(s.CW):s.frontFace(s.CCW),Z=B)}function pt(B){B!==pn?(Jt(s.CULL_FACE),B!==y&&(B===Pn?s.cullFace(s.BACK):B===vn?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pt(s.CULL_FACE),y=B}function Et(B){B!==w&&(ut&&s.lineWidth(B),w=B)}function oe(B,kt,tt){B?(Jt(s.POLYGON_OFFSET_FILL),(Y!==kt||X!==tt)&&(s.polygonOffset(kt,tt),Y=kt,X=tt)):Pt(s.POLYGON_OFFSET_FILL)}function zt(B){B?Jt(s.SCISSOR_TEST):Pt(s.SCISSOR_TEST)}function C(B){B===void 0&&(B=s.TEXTURE0+K-1),et!==B&&(s.activeTexture(B),et=B)}function b(B,kt,tt){tt===void 0&&(et===null?tt=s.TEXTURE0+K-1:tt=et);let ht=Ut[tt];ht===void 0&&(ht={type:void 0,texture:void 0},Ut[tt]=ht),(ht.type!==B||ht.texture!==kt)&&(et!==tt&&(s.activeTexture(tt),et=tt),s.bindTexture(B,kt||gt[B]),ht.type=B,ht.texture=kt)}function H(){const B=Ut[et];B!==void 0&&B.type!==void 0&&(s.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function st(){try{s.compressedTexImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ct(){try{s.compressedTexImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function rt(){try{s.texSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ne(){try{s.texSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Wt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ze(){try{s.texStorage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function xt(){try{s.texStorage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Xt(){try{s.texImage2D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(){try{s.texImage3D.apply(s,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Se(B){Xe.equals(B)===!1&&(s.scissor(B.x,B.y,B.z,B.w),Xe.copy(B))}function Qt(B){sn.equals(B)===!1&&(s.viewport(B.x,B.y,B.z,B.w),sn.copy(B))}function Ke(B,kt){let tt=l.get(kt);tt===void 0&&(tt=new WeakMap,l.set(kt,tt));let ht=tt.get(B);ht===void 0&&(ht=s.getUniformBlockIndex(kt,B.name),tt.set(B,ht))}function Pe(B,kt){const ht=l.get(kt).get(B);o.get(kt)!==ht&&(s.uniformBlockBinding(kt,ht,B.__bindingPointIndex),o.set(kt,ht))}function Rn(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),c={},et=null,Ut={},h={},u=new WeakMap,f=[],d=null,m=!1,x=null,g=null,p=null,M=null,_=null,S=null,U=null,E=new Dt(0,0,0),T=0,D=!1,Z=null,y=null,w=null,Y=null,X=null,Xe.set(0,0,s.canvas.width,s.canvas.height),sn.set(0,0,s.canvas.width,s.canvas.height),i.reset(),r.reset(),a.reset()}return{buffers:{color:i,depth:r,stencil:a},enable:Jt,disable:Pt,bindFramebuffer:me,drawBuffers:de,useProgram:Te,setBlending:P,setMaterial:wt,setFlipSided:bt,setCullFace:pt,setLineWidth:Et,setPolygonOffset:oe,setScissorTest:zt,activeTexture:C,bindTexture:b,unbindTexture:H,compressedTexImage2D:st,compressedTexImage3D:ct,texImage2D:Xt,texImage3D:Me,updateUBOMapping:Ke,uniformBlockBinding:Pe,texStorage2D:Ze,texStorage3D:xt,texSubImage2D:rt,texSubImage3D:ne,compressedTexSubImage2D:Rt,compressedTexSubImage3D:Wt,scissor:Se,viewport:Qt,reset:Rn}}function Zg(s,t){const e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2):(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0),s}function Kg(s,t){const e=s.image&&s.image.width?s.image.width/s.image.height:1;return e>t?(s.repeat.x=t/e,s.repeat.y=1,s.offset.x=(1-s.repeat.x)/2,s.offset.y=0):(s.repeat.x=1,s.repeat.y=e/t,s.offset.x=0,s.offset.y=(1-s.repeat.y)/2),s}function Jg(s){return s.repeat.x=1,s.repeat.y=1,s.offset.x=0,s.offset.y=0,s}function Nc(s,t,e,n){const i=Qg(n);switch(e){case ee:return s*t;case De:return s*t;case ue:return s*t*2;case xn:return s*t/i.components*i.byteLength;case vi:return s*t/i.components*i.byteLength;case yi:return s*t*2/i.components*i.byteLength;case Pi:return s*t*2/i.components*i.byteLength;case ye:return s*t*3/i.components*i.byteLength;case qt:return s*t*4/i.components*i.byteLength;case ms:return s*t*4/i.components*i.byteLength;case Bi:case Cs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Vs:case gr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Rs:case Hs:return Math.max(s,16)*Math.max(t,8)/4;case Ai:case gs:return Math.max(s,8)*Math.max(t,8)/2;case Js:case Hn:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ps:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qs:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ei:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ir:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ss:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case js:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Lr:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case L:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Q:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case dt:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case yt:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case jt:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Be:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Dn:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case bn:case Ii:case Cn:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Li:case Zi:return Math.ceil(s/4)*Math.ceil(t/4)*8;case xs:case _s:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qg(s){switch(s){case re:case is:return{byteLength:1,components:1};case Yi:case wi:case Oi:return{byteLength:2,components:1};case Ri:case Ds:return{byteLength:2,components:4};case Ye:case _i:case hi:return{byteLength:4,components:1};case Gt:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}const Yv={contain:Zg,cover:Kg,fill:Jg,getByteLength:Nc};function jg(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,b){return d?new OffscreenCanvas(C,b):Ja("canvas")}function x(C,b,H){let st=1;const ct=zt(C);if((ct.width>H||ct.height>H)&&(st=H/Math.max(ct.width,ct.height)),st<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const rt=Math.floor(st*ct.width),ne=Math.floor(st*ct.height);u===void 0&&(u=m(rt,ne));const Rt=b?m(rt,ne):u;return Rt.width=rt,Rt.height=ne,Rt.getContext("2d").drawImage(C,0,0,rt,ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+rt+"x"+ne+")."),Rt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),C;return C}function g(C){return C.generateMipmaps&&C.minFilter!==on&&C.minFilter!==ve}function p(C){s.generateMipmap(C)}function M(C,b,H,st,ct=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let rt=b;if(b===s.RED&&(H===s.FLOAT&&(rt=s.R32F),H===s.HALF_FLOAT&&(rt=s.R16F),H===s.UNSIGNED_BYTE&&(rt=s.R8)),b===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(rt=s.R8UI),H===s.UNSIGNED_SHORT&&(rt=s.R16UI),H===s.UNSIGNED_INT&&(rt=s.R32UI),H===s.BYTE&&(rt=s.R8I),H===s.SHORT&&(rt=s.R16I),H===s.INT&&(rt=s.R32I)),b===s.RG&&(H===s.FLOAT&&(rt=s.RG32F),H===s.HALF_FLOAT&&(rt=s.RG16F),H===s.UNSIGNED_BYTE&&(rt=s.RG8)),b===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(rt=s.RG8UI),H===s.UNSIGNED_SHORT&&(rt=s.RG16UI),H===s.UNSIGNED_INT&&(rt=s.RG32UI),H===s.BYTE&&(rt=s.RG8I),H===s.SHORT&&(rt=s.RG16I),H===s.INT&&(rt=s.RG32I)),b===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(rt=s.RGB8UI),H===s.UNSIGNED_SHORT&&(rt=s.RGB16UI),H===s.UNSIGNED_INT&&(rt=s.RGB32UI),H===s.BYTE&&(rt=s.RGB8I),H===s.SHORT&&(rt=s.RGB16I),H===s.INT&&(rt=s.RGB32I)),b===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(rt=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(rt=s.RGBA16UI),H===s.UNSIGNED_INT&&(rt=s.RGBA32UI),H===s.BYTE&&(rt=s.RGBA8I),H===s.SHORT&&(rt=s.RGBA16I),H===s.INT&&(rt=s.RGBA32I)),b===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(rt=s.RGB9_E5),b===s.RGBA){const ne=ct?N:cn.getTransfer(st);H===s.FLOAT&&(rt=s.RGBA32F),H===s.HALF_FLOAT&&(rt=s.RGBA16F),H===s.UNSIGNED_BYTE&&(rt=ne===I?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(rt=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(rt=s.RGB5_A1)}return(rt===s.R16F||rt===s.R32F||rt===s.RG16F||rt===s.RG32F||rt===s.RGBA16F||rt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function _(C,b){let H;return C?b===null||b===Ye||b===ui?H=s.DEPTH24_STENCIL8:b===hi?H=s.DEPTH32F_STENCIL8:b===Yi&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ye||b===ui?H=s.DEPTH_COMPONENT24:b===hi?H=s.DEPTH_COMPONENT32F:b===Yi&&(H=s.DEPTH_COMPONENT16),H}function S(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==on&&C.minFilter!==ve?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function U(C){const b=C.target;b.removeEventListener("dispose",U),T(b),b.isVideoTexture&&h.delete(b)}function E(C){const b=C.target;b.removeEventListener("dispose",E),Z(b)}function T(C){const b=n.get(C);if(b.__webglInit===void 0)return;const H=C.source,st=f.get(H);if(st){const ct=st[b.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&D(C),Object.keys(st).length===0&&f.delete(H)}n.remove(C)}function D(C){const b=n.get(C);s.deleteTexture(b.__webglTexture);const H=C.source,st=f.get(H);delete st[b.__cacheKey],a.memory.textures--}function Z(C){const b=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(b.__webglFramebuffer[st]))for(let ct=0;ct<b.__webglFramebuffer[st].length;ct++)s.deleteFramebuffer(b.__webglFramebuffer[st][ct]);else s.deleteFramebuffer(b.__webglFramebuffer[st]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[st])}else{if(Array.isArray(b.__webglFramebuffer))for(let st=0;st<b.__webglFramebuffer.length;st++)s.deleteFramebuffer(b.__webglFramebuffer[st]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let st=0;st<b.__webglColorRenderbuffer.length;st++)b.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[st]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=C.textures;for(let st=0,ct=H.length;st<ct;st++){const rt=n.get(H[st]);rt.__webglTexture&&(s.deleteTexture(rt.__webglTexture),a.memory.textures--),n.remove(H[st])}n.remove(C)}let y=0;function w(){y=0}function Y(){const C=y;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),y+=1,C}function X(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function K(C,b){const H=n.get(C);if(C.isVideoTexture&&Et(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const st=C.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{sn(H,C,b);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+b)}function ut(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){sn(H,C,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+b)}function W(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){sn(H,C,b);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+b)}function mt(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){it(H,C,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+b)}const et={[kn]:s.REPEAT,[un]:s.CLAMP_TO_EDGE,[$n]:s.MIRRORED_REPEAT},Ut={[on]:s.NEAREST,[qn]:s.NEAREST_MIPMAP_NEAREST,[Ln]:s.NEAREST_MIPMAP_LINEAR,[ve]:s.LINEAR,[ti]:s.LINEAR_MIPMAP_NEAREST,[ln]:s.LINEAR_MIPMAP_LINEAR},Ot={[Ya]:s.NEVER,[jl]:s.ALWAYS,[Eo]:s.LESS,[os]:s.LEQUAL,[ca]:s.EQUAL,[Ql]:s.GEQUAL,[To]:s.GREATER,[ha]:s.NOTEQUAL};function Bt(C,b){if(b.type===hi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ve||b.magFilter===ti||b.magFilter===Ln||b.magFilter===ln||b.minFilter===ve||b.minFilter===ti||b.minFilter===Ln||b.minFilter===ln)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,et[b.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,et[b.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,et[b.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Ut[b.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Ut[b.minFilter]),b.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Ot[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===on||b.minFilter!==Ln&&b.minFilter!==ln||b.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Xe(C,b){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",U));const st=b.source;let ct=f.get(st);ct===void 0&&(ct={},f.set(st,ct));const rt=X(b);if(rt!==C.__cacheKey){ct[rt]===void 0&&(ct[rt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ct[rt].usedTimes++;const ne=ct[C.__cacheKey];ne!==void 0&&(ct[C.__cacheKey].usedTimes--,ne.usedTimes===0&&D(b)),C.__cacheKey=rt,C.__webglTexture=ct[rt].texture}return H}function sn(C,b,H){let st=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=s.TEXTURE_3D);const ct=Xe(C,b),rt=b.source;e.bindTexture(st,C.__webglTexture,s.TEXTURE0+H);const ne=n.get(rt);if(rt.version!==ne.__version||ct===!0){e.activeTexture(s.TEXTURE0+H);const Rt=cn.getPrimaries(cn.workingColorSpace),Wt=b.colorSpace===ki?null:cn.getPrimaries(b.colorSpace),Ze=b.colorSpace===ki||Rt===Wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ze);let xt=x(b.image,!1,i.maxTextureSize);xt=oe(b,xt);const Xt=r.convert(b.format,b.colorSpace),Me=r.convert(b.type);let Se=M(b.internalFormat,Xt,Me,b.colorSpace,b.isVideoTexture);Bt(st,b);let Qt;const Ke=b.mipmaps,Pe=b.isVideoTexture!==!0,Rn=ne.__version===void 0||ct===!0,B=rt.dataReady,kt=S(b,xt);if(b.isDepthTexture)Se=_(b.format===Sn,b.type),Rn&&(Pe?e.texStorage2D(s.TEXTURE_2D,1,Se,xt.width,xt.height):e.texImage2D(s.TEXTURE_2D,0,Se,xt.width,xt.height,0,Xt,Me,null));else if(b.isDataTexture)if(Ke.length>0){Pe&&Rn&&e.texStorage2D(s.TEXTURE_2D,kt,Se,Ke[0].width,Ke[0].height);for(let tt=0,ht=Ke.length;tt<ht;tt++)Qt=Ke[tt],Pe?B&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,Qt.width,Qt.height,Xt,Me,Qt.data):e.texImage2D(s.TEXTURE_2D,tt,Se,Qt.width,Qt.height,0,Xt,Me,Qt.data);b.generateMipmaps=!1}else Pe?(Rn&&e.texStorage2D(s.TEXTURE_2D,kt,Se,xt.width,xt.height),B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt.width,xt.height,Xt,Me,xt.data)):e.texImage2D(s.TEXTURE_2D,0,Se,xt.width,xt.height,0,Xt,Me,xt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Pe&&Rn&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,Se,Ke[0].width,Ke[0].height,xt.depth);for(let tt=0,ht=Ke.length;tt<ht;tt++)if(Qt=Ke[tt],b.format!==qt)if(Xt!==null)if(Pe){if(B)if(b.layerUpdates.size>0){const Nt=Nc(Qt.width,Qt.height,b.format,b.type);for(const Vt of b.layerUpdates){const tn=Qt.data.subarray(Vt*Nt/Qt.data.BYTES_PER_ELEMENT,(Vt+1)*Nt/Qt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,Vt,Qt.width,Qt.height,1,Xt,tn,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,Qt.width,Qt.height,xt.depth,Xt,Qt.data,0,0)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,tt,Se,Qt.width,Qt.height,xt.depth,0,Qt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?B&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,Qt.width,Qt.height,xt.depth,Xt,Me,Qt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,tt,Se,Qt.width,Qt.height,xt.depth,0,Xt,Me,Qt.data)}else{Pe&&Rn&&e.texStorage2D(s.TEXTURE_2D,kt,Se,Ke[0].width,Ke[0].height);for(let tt=0,ht=Ke.length;tt<ht;tt++)Qt=Ke[tt],b.format!==qt?Xt!==null?Pe?B&&e.compressedTexSubImage2D(s.TEXTURE_2D,tt,0,0,Qt.width,Qt.height,Xt,Qt.data):e.compressedTexImage2D(s.TEXTURE_2D,tt,Se,Qt.width,Qt.height,0,Qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?B&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,Qt.width,Qt.height,Xt,Me,Qt.data):e.texImage2D(s.TEXTURE_2D,tt,Se,Qt.width,Qt.height,0,Xt,Me,Qt.data)}else if(b.isDataArrayTexture)if(Pe){if(Rn&&e.texStorage3D(s.TEXTURE_2D_ARRAY,kt,Se,xt.width,xt.height,xt.depth),B)if(b.layerUpdates.size>0){const tt=Nc(xt.width,xt.height,b.format,b.type);for(const ht of b.layerUpdates){const Nt=xt.data.subarray(ht*tt/xt.data.BYTES_PER_ELEMENT,(ht+1)*tt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ht,xt.width,xt.height,1,Xt,Me,Nt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Xt,Me,xt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Se,xt.width,xt.height,xt.depth,0,Xt,Me,xt.data);else if(b.isData3DTexture)Pe?(Rn&&e.texStorage3D(s.TEXTURE_3D,kt,Se,xt.width,xt.height,xt.depth),B&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Xt,Me,xt.data)):e.texImage3D(s.TEXTURE_3D,0,Se,xt.width,xt.height,xt.depth,0,Xt,Me,xt.data);else if(b.isFramebufferTexture){if(Rn)if(Pe)e.texStorage2D(s.TEXTURE_2D,kt,Se,xt.width,xt.height);else{let tt=xt.width,ht=xt.height;for(let Nt=0;Nt<kt;Nt++)e.texImage2D(s.TEXTURE_2D,Nt,Se,tt,ht,0,Xt,Me,null),tt>>=1,ht>>=1}}else if(Ke.length>0){if(Pe&&Rn){const tt=zt(Ke[0]);e.texStorage2D(s.TEXTURE_2D,kt,Se,tt.width,tt.height)}for(let tt=0,ht=Ke.length;tt<ht;tt++)Qt=Ke[tt],Pe?B&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,Xt,Me,Qt):e.texImage2D(s.TEXTURE_2D,tt,Se,Xt,Me,Qt);b.generateMipmaps=!1}else if(Pe){if(Rn){const tt=zt(xt);e.texStorage2D(s.TEXTURE_2D,kt,Se,tt.width,tt.height)}B&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Xt,Me,xt)}else e.texImage2D(s.TEXTURE_2D,0,Se,Xt,Me,xt);g(b)&&p(st),ne.__version=rt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function it(C,b,H){if(b.image.length!==6)return;const st=Xe(C,b),ct=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+H);const rt=n.get(ct);if(ct.version!==rt.__version||st===!0){e.activeTexture(s.TEXTURE0+H);const ne=cn.getPrimaries(cn.workingColorSpace),Rt=b.colorSpace===ki?null:cn.getPrimaries(b.colorSpace),Wt=b.colorSpace===ki||ne===Rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);const Ze=b.isCompressedTexture||b.image[0].isCompressedTexture,xt=b.image[0]&&b.image[0].isDataTexture,Xt=[];for(let ht=0;ht<6;ht++)!Ze&&!xt?Xt[ht]=x(b.image[ht],!0,i.maxCubemapSize):Xt[ht]=xt?b.image[ht].image:b.image[ht],Xt[ht]=oe(b,Xt[ht]);const Me=Xt[0],Se=r.convert(b.format,b.colorSpace),Qt=r.convert(b.type),Ke=M(b.internalFormat,Se,Qt,b.colorSpace),Pe=b.isVideoTexture!==!0,Rn=rt.__version===void 0||st===!0,B=ct.dataReady;let kt=S(b,Me);Bt(s.TEXTURE_CUBE_MAP,b);let tt;if(Ze){Pe&&Rn&&e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,Ke,Me.width,Me.height);for(let ht=0;ht<6;ht++){tt=Xt[ht].mipmaps;for(let Nt=0;Nt<tt.length;Nt++){const Vt=tt[Nt];b.format!==qt?Se!==null?Pe?B&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt,0,0,Vt.width,Vt.height,Se,Vt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt,Ke,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt,0,0,Vt.width,Vt.height,Se,Qt,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt,Ke,Vt.width,Vt.height,0,Se,Qt,Vt.data)}}}else{if(tt=b.mipmaps,Pe&&Rn){tt.length>0&&kt++;const ht=zt(Xt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,kt,Ke,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(xt){Pe?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Xt[ht].width,Xt[ht].height,Se,Qt,Xt[ht].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ke,Xt[ht].width,Xt[ht].height,0,Se,Qt,Xt[ht].data);for(let Nt=0;Nt<tt.length;Nt++){const tn=tt[Nt].image[ht].image;Pe?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt+1,0,0,tn.width,tn.height,Se,Qt,tn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt+1,Ke,tn.width,tn.height,0,Se,Qt,tn.data)}}else{Pe?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,Se,Qt,Xt[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,Ke,Se,Qt,Xt[ht]);for(let Nt=0;Nt<tt.length;Nt++){const Vt=tt[Nt];Pe?B&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt+1,0,0,Se,Qt,Vt.image[ht]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,Nt+1,Ke,Se,Qt,Vt.image[ht])}}}g(b)&&p(s.TEXTURE_CUBE_MAP),rt.__version=ct.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function gt(C,b,H,st,ct,rt){const ne=r.convert(H.format,H.colorSpace),Rt=r.convert(H.type),Wt=M(H.internalFormat,ne,Rt,H.colorSpace);if(!n.get(b).__hasExternalTextures){const xt=Math.max(1,b.width>>rt),Xt=Math.max(1,b.height>>rt);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,rt,Wt,xt,Xt,b.depth,0,ne,Rt,null):e.texImage2D(ct,rt,Wt,xt,Xt,0,ne,Rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),pt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,ct,n.get(H).__webglTexture,0,bt(b)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,ct,n.get(H).__webglTexture,rt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Jt(C,b,H){if(s.bindRenderbuffer(s.RENDERBUFFER,C),b.depthBuffer){const st=b.depthTexture,ct=st&&st.isDepthTexture?st.type:null,rt=_(b.stencilBuffer,ct),ne=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=bt(b);pt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Rt,rt,b.width,b.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,rt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,rt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,C)}else{const st=b.textures;for(let ct=0;ct<st.length;ct++){const rt=st[ct],ne=r.convert(rt.format,rt.colorSpace),Rt=r.convert(rt.type),Wt=M(rt.internalFormat,ne,Rt,rt.colorSpace),Ze=bt(b);H&&pt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,Wt,b.width,b.height):pt(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ze,Wt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Wt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),K(b.depthTexture,0);const st=n.get(b.depthTexture).__webglTexture,ct=bt(b);if(b.depthTexture.format===xe)pt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0);else if(b.depthTexture.format===Sn)pt(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0,ct):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function me(C){const b=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const st=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){const ct=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",ct)};st.addEventListener("dispose",ct),b.__depthDisposeCallback=ct}b.__boundDepthTexture=st}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Pt(b.__webglFramebuffer,C)}else if(H){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=s.createRenderbuffer(),Jt(b.__webglDepthbuffer[st],C,!1);else{const ct=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=b.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,rt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),Jt(b.__webglDepthbuffer,C,!1);else{const st=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function de(C,b,H){const st=n.get(C);b!==void 0&&gt(st.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&me(C)}function Te(C){const b=C.texture,H=n.get(C),st=n.get(b);C.addEventListener("dispose",E);const ct=C.textures,rt=C.isWebGLCubeRenderTarget===!0,ne=ct.length>1;if(ne||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=b.version,a.memory.textures++),rt){H.__webglFramebuffer=[];for(let Rt=0;Rt<6;Rt++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[Rt]=[];for(let Wt=0;Wt<b.mipmaps.length;Wt++)H.__webglFramebuffer[Rt][Wt]=s.createFramebuffer()}else H.__webglFramebuffer[Rt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let Rt=0;Rt<b.mipmaps.length;Rt++)H.__webglFramebuffer[Rt]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(ne)for(let Rt=0,Wt=ct.length;Rt<Wt;Rt++){const Ze=n.get(ct[Rt]);Ze.__webglTexture===void 0&&(Ze.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&pt(C)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Rt=0;Rt<ct.length;Rt++){const Wt=ct[Rt];H.__webglColorRenderbuffer[Rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[Rt]);const Ze=r.convert(Wt.format,Wt.colorSpace),xt=r.convert(Wt.type),Xt=M(Wt.internalFormat,Ze,xt,Wt.colorSpace,C.isXRRenderTarget===!0),Me=bt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Me,Xt,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Rt,s.RENDERBUFFER,H.__webglColorRenderbuffer[Rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),Jt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(rt){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),Bt(s.TEXTURE_CUBE_MAP,b);for(let Rt=0;Rt<6;Rt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Wt=0;Wt<b.mipmaps.length;Wt++)gt(H.__webglFramebuffer[Rt][Wt],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Wt);else gt(H.__webglFramebuffer[Rt],C,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0);g(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(ne){for(let Rt=0,Wt=ct.length;Rt<Wt;Rt++){const Ze=ct[Rt],xt=n.get(Ze);e.bindTexture(s.TEXTURE_2D,xt.__webglTexture),Bt(s.TEXTURE_2D,Ze),gt(H.__webglFramebuffer,C,Ze,s.COLOR_ATTACHMENT0+Rt,s.TEXTURE_2D,0),g(Ze)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let Rt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Rt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Rt,st.__webglTexture),Bt(Rt,b),b.mipmaps&&b.mipmaps.length>0)for(let Wt=0;Wt<b.mipmaps.length;Wt++)gt(H.__webglFramebuffer[Wt],C,b,s.COLOR_ATTACHMENT0,Rt,Wt);else gt(H.__webglFramebuffer,C,b,s.COLOR_ATTACHMENT0,Rt,0);g(b)&&p(Rt),e.unbindTexture()}C.depthBuffer&&me(C)}function Ve(C){const b=C.textures;for(let H=0,st=b.length;H<st;H++){const ct=b[H];if(g(ct)){const rt=C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ne=n.get(ct).__webglTexture;e.bindTexture(rt,ne),p(rt),e.unbindTexture()}}}const lt=[],P=[];function wt(C){if(C.samples>0){if(pt(C)===!1){const b=C.textures,H=C.width,st=C.height;let ct=s.COLOR_BUFFER_BIT;const rt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=n.get(C),Rt=b.length>1;if(Rt)for(let Wt=0;Wt<b.length;Wt++)e.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Wt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Wt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let Wt=0;Wt<b.length;Wt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),Rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ne.__webglColorRenderbuffer[Wt]);const Ze=n.get(b[Wt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ze,0)}s.blitFramebuffer(0,0,H,st,0,0,H,st,ct,s.NEAREST),l===!0&&(lt.length=0,P.length=0,lt.push(s.COLOR_ATTACHMENT0+Wt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(lt.push(rt),P.push(rt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Rt)for(let Wt=0;Wt<b.length;Wt++){e.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Wt,s.RENDERBUFFER,ne.__webglColorRenderbuffer[Wt]);const Ze=n.get(b[Wt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Wt,s.TEXTURE_2D,Ze,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function bt(C){return Math.min(i.maxSamples,C.samples)}function pt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Et(C){const b=a.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function oe(C,b){const H=C.colorSpace,st=C.format,ct=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Ws&&H!==ki&&(cn.getTransfer(H)===I?(st!==qt||ct!==re)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function zt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=w,this.setTexture2D=K,this.setTexture2DArray=ut,this.setTexture3D=W,this.setTextureCube=mt,this.rebindTextures=de,this.setupRenderTarget=Te,this.updateRenderTargetMipmap=Ve,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=pt}function $g(s,t){function e(n,i=ki){let r;const a=cn.getTransfer(i);if(n===re)return s.UNSIGNED_BYTE;if(n===Ri)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ds)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Gt)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===is)return s.BYTE;if(n===wi)return s.SHORT;if(n===Yi)return s.UNSIGNED_SHORT;if(n===_i)return s.INT;if(n===Ye)return s.UNSIGNED_INT;if(n===hi)return s.FLOAT;if(n===Oi)return s.HALF_FLOAT;if(n===ee)return s.ALPHA;if(n===ye)return s.RGB;if(n===qt)return s.RGBA;if(n===De)return s.LUMINANCE;if(n===ue)return s.LUMINANCE_ALPHA;if(n===xe)return s.DEPTH_COMPONENT;if(n===Sn)return s.DEPTH_STENCIL;if(n===xn)return s.RED;if(n===vi)return s.RED_INTEGER;if(n===yi)return s.RG;if(n===Pi)return s.RG_INTEGER;if(n===ms)return s.RGBA_INTEGER;if(n===Bi||n===Cs||n===Vs||n===gr)if(a===I)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bi)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bi)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Vs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ai||n===Rs||n===gs||n===Hs)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ai)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rs)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gs)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hs)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Js||n===Hn||n===Pr)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Js||n===Hn)return a===I?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Pr)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ps||n===Qs||n===ei||n===Ir||n===ss||n===js||n===Lr||n===L||n===Q||n===dt||n===yt||n===jt||n===Be||n===Dn)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ps)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qs)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ei)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ir)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ss)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===js)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lr)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===L)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Q)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dt)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yt)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jt)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Be)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dn)return a===I?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bn||n===Ii||n===Cn)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===bn)return a===I?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ii)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cn)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Li||n===Zi||n===xs||n===_s)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===bn)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zi)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xs)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_s)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ui?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class tx extends Ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Da extends $e{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ex={type:"move"};class Fc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Da,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Da,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Da,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ex)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Da;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const nx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ix=`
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

}`;class sx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ni,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Bs({vertexShader:nx,fragmentShader:ix,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pi(new Ra(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rx extends sr{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null;const x=new sx,g=e.getContextAttributes();let p=null,M=null;const _=[],S=[],U=new at;let E=null;const T=new Ui;T.layers.enable(1),T.viewport=new je;const D=new Ui;D.layers.enable(2),D.viewport=new je;const Z=[T,D],y=new tx;y.layers.enable(1),y.layers.enable(2);let w=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let gt=_[it];return gt===void 0&&(gt=new Fc,_[it]=gt),gt.getTargetRaySpace()},this.getControllerGrip=function(it){let gt=_[it];return gt===void 0&&(gt=new Fc,_[it]=gt),gt.getGripSpace()},this.getHand=function(it){let gt=_[it];return gt===void 0&&(gt=new Fc,_[it]=gt),gt.getHandSpace()};function X(it){const gt=S.indexOf(it.inputSource);if(gt===-1)return;const Jt=_[gt];Jt!==void 0&&(Jt.update(it.inputSource,it.frame,c||a),Jt.dispatchEvent({type:it.type,data:it.inputSource}))}function K(){i.removeEventListener("select",X),i.removeEventListener("selectstart",X),i.removeEventListener("selectend",X),i.removeEventListener("squeeze",X),i.removeEventListener("squeezestart",X),i.removeEventListener("squeezeend",X),i.removeEventListener("end",K),i.removeEventListener("inputsourceschange",ut);for(let it=0;it<_.length;it++){const gt=S[it];gt!==null&&(S[it]=null,_[it].disconnect(gt))}w=null,Y=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,i=null,M=null,sn.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){o=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(it){if(i=it,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",X),i.addEventListener("selectstart",X),i.addEventListener("selectend",X),i.addEventListener("squeeze",X),i.addEventListener("squeezestart",X),i.addEventListener("squeezeend",X),i.addEventListener("end",K),i.addEventListener("inputsourceschange",ut),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(U),i.renderState.layers===void 0){const gt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,gt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Us(d.framebufferWidth,d.framebufferHeight,{format:qt,type:re,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let gt=null,Jt=null,Pt=null;g.depth&&(Pt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=g.stencil?Sn:xe,Jt=g.stencil?ui:Ye);const me={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};u=new XRWebGLBinding(i,e),f=u.createProjectionLayer(me),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Us(f.textureWidth,f.textureHeight,{format:qt,type:re,depthTexture:new fu(f.textureWidth,f.textureHeight,Jt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),sn.setContext(i),sn.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ut(it){for(let gt=0;gt<it.removed.length;gt++){const Jt=it.removed[gt],Pt=S.indexOf(Jt);Pt>=0&&(S[Pt]=null,_[Pt].disconnect(Jt))}for(let gt=0;gt<it.added.length;gt++){const Jt=it.added[gt];let Pt=S.indexOf(Jt);if(Pt===-1){for(let de=0;de<_.length;de++)if(de>=S.length){S.push(Jt),Pt=de;break}else if(S[de]===null){S[de]=Jt,Pt=de;break}if(Pt===-1)break}const me=_[Pt];me&&me.connect(Jt)}}const W=new R,mt=new R;function et(it,gt,Jt){W.setFromMatrixPosition(gt.matrixWorld),mt.setFromMatrixPosition(Jt.matrixWorld);const Pt=W.distanceTo(mt),me=gt.projectionMatrix.elements,de=Jt.projectionMatrix.elements,Te=me[14]/(me[10]-1),Ve=me[14]/(me[10]+1),lt=(me[9]+1)/me[5],P=(me[9]-1)/me[5],wt=(me[8]-1)/me[0],bt=(de[8]+1)/de[0],pt=Te*wt,Et=Te*bt,oe=Pt/(-wt+bt),zt=oe*-wt;if(gt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(zt),it.translateZ(oe),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),me[10]===-1)it.projectionMatrix.copy(gt.projectionMatrix),it.projectionMatrixInverse.copy(gt.projectionMatrixInverse);else{const C=Te+oe,b=Ve+oe,H=pt-zt,st=Et+(Pt-zt),ct=lt*Ve/b*C,rt=P*Ve/b*C;it.projectionMatrix.makePerspective(H,st,ct,rt,C,b),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function Ut(it,gt){gt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(gt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(i===null)return;let gt=it.near,Jt=it.far;x.texture!==null&&(x.depthNear>0&&(gt=x.depthNear),x.depthFar>0&&(Jt=x.depthFar)),y.near=D.near=T.near=gt,y.far=D.far=T.far=Jt,(w!==y.near||Y!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),w=y.near,Y=y.far);const Pt=it.parent,me=y.cameras;Ut(y,Pt);for(let de=0;de<me.length;de++)Ut(me[de],Pt);me.length===2?et(y,T,D):y.projectionMatrix.copy(T.projectionMatrix),Ot(it,y,Pt)};function Ot(it,gt,Jt){Jt===null?it.matrix.copy(gt.matrixWorld):(it.matrix.copy(Jt.matrixWorld),it.matrix.invert(),it.matrix.multiply(gt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(gt.projectionMatrix),it.projectionMatrixInverse.copy(gt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=fa*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(it){l=it,f!==null&&(f.fixedFoveation=it),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=it)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let Bt=null;function Xe(it,gt){if(h=gt.getViewerPose(c||a),m=gt,h!==null){const Jt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let Pt=!1;Jt.length!==y.cameras.length&&(y.cameras.length=0,Pt=!0);for(let de=0;de<Jt.length;de++){const Te=Jt[de];let Ve=null;if(d!==null)Ve=d.getViewport(Te);else{const P=u.getViewSubImage(f,Te);Ve=P.viewport,de===0&&(t.setRenderTargetTextures(M,P.colorTexture,f.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(M))}let lt=Z[de];lt===void 0&&(lt=new Ui,lt.layers.enable(de),lt.viewport=new je,Z[de]=lt),lt.matrix.fromArray(Te.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(Te.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Ve.x,Ve.y,Ve.width,Ve.height),de===0&&(y.matrix.copy(lt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Pt===!0&&y.cameras.push(lt)}const me=i.enabledFeatures;if(me&&me.includes("depth-sensing")){const de=u.getDepthInformation(Jt[0]);de&&de.isValid&&de.texture&&x.init(t,de,i.renderState)}}for(let Jt=0;Jt<_.length;Jt++){const Pt=S[Jt],me=_[Jt];Pt!==null&&me!==void 0&&me.update(Pt,gt,c||a)}Bt&&Bt(it,gt),gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:gt}),m=null}const sn=new su;sn.setAnimationLoop(Xe),this.setAnimationLoop=function(it){Bt=it},this.dispose=function(){}}}const Xr=new Ms,ax=new fe;function ox(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,eu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,M,_,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,S)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Tt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Tt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=t.get(p),_=M.envMap,S=M.envMapRotation;_&&(g.envMap.value=_,Xr.copy(S),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),g.envMapRotation.value.setFromMatrix4(ax.makeRotationFromEuler(Xr)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=_*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const M=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function lx(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const S=_.program;n.uniformBlockBinding(M,S)}function c(M,_){let S=i[M.id];S===void 0&&(m(M),S=h(M),i[M.id]=S,M.addEventListener("dispose",g));const U=_.program;n.updateUBOMapping(M,U);const E=t.render.frame;r[M.id]!==E&&(f(M),r[M.id]=E)}function h(M){const _=u();M.__bindingPointIndex=_;const S=s.createBuffer(),U=M.__size,E=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,U,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,S),S}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const _=i[M.id],S=M.uniforms,U=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let E=0,T=S.length;E<T;E++){const D=Array.isArray(S[E])?S[E]:[S[E]];for(let Z=0,y=D.length;Z<y;Z++){const w=D[Z];if(d(w,E,Z,U)===!0){const Y=w.__offset,X=Array.isArray(w.value)?w.value:[w.value];let K=0;for(let ut=0;ut<X.length;ut++){const W=X[ut],mt=x(W);typeof W=="number"||typeof W=="boolean"?(w.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,Y+K,w.__data)):W.isMatrix3?(w.__data[0]=W.elements[0],w.__data[1]=W.elements[1],w.__data[2]=W.elements[2],w.__data[3]=0,w.__data[4]=W.elements[3],w.__data[5]=W.elements[4],w.__data[6]=W.elements[5],w.__data[7]=0,w.__data[8]=W.elements[6],w.__data[9]=W.elements[7],w.__data[10]=W.elements[8],w.__data[11]=0):(W.toArray(w.__data,K),K+=mt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,Y,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(M,_,S,U){const E=M.value,T=_+"_"+S;if(U[T]===void 0)return typeof E=="number"||typeof E=="boolean"?U[T]=E:U[T]=E.clone(),!0;{const D=U[T];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return U[T]=E,!0}else if(D.equals(E)===!1)return D.copy(E),!0}return!1}function m(M){const _=M.uniforms;let S=0;const U=16;for(let T=0,D=_.length;T<D;T++){const Z=Array.isArray(_[T])?_[T]:[_[T]];for(let y=0,w=Z.length;y<w;y++){const Y=Z[y],X=Array.isArray(Y.value)?Y.value:[Y.value];for(let K=0,ut=X.length;K<ut;K++){const W=X[K],mt=x(W),et=S%U,Ut=et%mt.boundary,Ot=et+Ut;S+=Ut,Ot!==0&&U-Ot<mt.storage&&(S+=U-Ot),Y.__data=new Float32Array(mt.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=S,S+=mt.storage}}}const E=S%U;return E>0&&(S+=U-E),M.__size=S,M.__cache={},this}function x(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){const _=M.target;_.removeEventListener("dispose",g);const S=a.indexOf(_.__bindingPointIndex);a.splice(S,1),s.deleteBuffer(i[_.id]),delete i[_.id],delete r[_.id]}function p(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},r={}}return{bind:l,update:c,dispose:p}}class cx{constructor(t={}){const{canvas:e=Rd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const d=new Uint32Array(4),m=new Int32Array(4);let x=null,g=null;const p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ki,this.toneMapping=Tn,this.toneMappingExposure=1;const _=this;let S=!1,U=0,E=0,T=null,D=-1,Z=null;const y=new je,w=new je;let Y=null;const X=new Dt(0);let K=0,ut=e.width,W=e.height,mt=1,et=null,Ut=null;const Ot=new je(0,0,ut,W),Bt=new je(0,0,ut,W);let Xe=!1;const sn=new Zo;let it=!1,gt=!1;const Jt=new fe,Pt=new fe,me=new R,de=new je,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ve=!1;function lt(){return T===null?mt:1}let P=n;function wt(A,z){return e.getContext(A,z)}try{const A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",ht,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),P===null){const z="webgl2";if(P=wt(z,A),P===null)throw wt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let bt,pt,Et,oe,zt,C,b,H,st,ct,rt,ne,Rt,Wt,Ze,xt,Xt,Me,Se,Qt,Ke,Pe,Rn,B;function kt(){bt=new d0(P),bt.init(),Pe=new $g(P,bt),pt=new o0(P,bt,t,Pe),Et=new Yg(P),pt.reverseDepthBuffer&&Et.buffers.depth.setReversed(!0),oe=new g0(P),zt=new Ug,C=new jg(P,bt,Et,zt,pt,Pe,oe),b=new c0(_),H=new f0(_),st=new ip(P),Rn=new r0(P,st),ct=new p0(P,st,oe,Rn),rt=new _0(P,ct,st,oe),Se=new x0(P,pt,C),xt=new l0(zt),ne=new Dg(_,b,H,bt,pt,Rn,xt),Rt=new ox(_,zt),Wt=new Fg,Ze=new Hg(bt),Me=new s0(_,b,H,Et,rt,f,l),Xt=new Xg(_,rt,pt),B=new lx(P,oe,pt,Et),Qt=new a0(P,bt,oe),Ke=new m0(P,bt,oe),oe.programs=ne.programs,_.capabilities=pt,_.extensions=bt,_.properties=zt,_.renderLists=Wt,_.shadowMap=Xt,_.state=Et,_.info=oe}kt();const tt=new rx(_,P);this.xr=tt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const A=bt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=bt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(A){A!==void 0&&(mt=A,this.setSize(ut,W,!1))},this.getSize=function(A){return A.set(ut,W)},this.setSize=function(A,z,G=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ut=A,W=z,e.width=Math.floor(A*mt),e.height=Math.floor(z*mt),G===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(ut*mt,W*mt).floor()},this.setDrawingBufferSize=function(A,z,G){ut=A,W=z,mt=G,e.width=Math.floor(A*G),e.height=Math.floor(z*G),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(y)},this.getViewport=function(A){return A.copy(Ot)},this.setViewport=function(A,z,G,q){A.isVector4?Ot.set(A.x,A.y,A.z,A.w):Ot.set(A,z,G,q),Et.viewport(y.copy(Ot).multiplyScalar(mt).round())},this.getScissor=function(A){return A.copy(Bt)},this.setScissor=function(A,z,G,q){A.isVector4?Bt.set(A.x,A.y,A.z,A.w):Bt.set(A,z,G,q),Et.scissor(w.copy(Bt).multiplyScalar(mt).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(A){Et.setScissorTest(Xe=A)},this.setOpaqueSort=function(A){et=A},this.setTransparentSort=function(A){Ut=A},this.getClearColor=function(A){return A.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor.apply(Me,arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha.apply(Me,arguments)},this.clear=function(A=!0,z=!0,G=!0){let q=0;if(A){let k=!1;if(T!==null){const vt=T.texture.format;k=vt===ms||vt===Pi||vt===vi}if(k){const vt=T.texture.type,Ft=vt===re||vt===Ye||vt===Yi||vt===ui||vt===Ri||vt===Ds,te=Me.getClearColor(),ie=Me.getClearAlpha(),ge=te.r,_e=te.g,ae=te.b;Ft?(d[0]=ge,d[1]=_e,d[2]=ae,d[3]=ie,P.clearBufferuiv(P.COLOR,0,d)):(m[0]=ge,m[1]=_e,m[2]=ae,m[3]=ie,P.clearBufferiv(P.COLOR,0,m))}else q|=P.COLOR_BUFFER_BIT}z&&(q|=P.DEPTH_BUFFER_BIT,P.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),G&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ht,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),Wt.dispose(),Ze.dispose(),zt.dispose(),b.dispose(),H.dispose(),rt.dispose(),Rn.dispose(),B.dispose(),ne.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",ed),tt.removeEventListener("sessionend",nd),sa.stop()};function ht(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const A=oe.autoReset,z=Xt.enabled,G=Xt.autoUpdate,q=Xt.needsUpdate,k=Xt.type;kt(),oe.autoReset=A,Xt.enabled=z,Xt.autoUpdate=G,Xt.needsUpdate=q,Xt.type=k}function Vt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function tn(A){const z=A.target;z.removeEventListener("dispose",tn),mi(z)}function mi(A){fs(A),zt.remove(A)}function fs(A){const z=zt.get(A).programs;z!==void 0&&(z.forEach(function(G){ne.releaseProgram(G)}),A.isShaderMaterial&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,G,q,k,vt){z===null&&(z=Te);const Ft=k.isMesh&&k.matrixWorld.determinant()<0,te=j_(A,z,G,q,k);Et.setMaterial(q,Ft);let ie=G.index,ge=1;if(q.wireframe===!0){if(ie=ct.getWireframeAttribute(G),ie===void 0)return;ge=2}const _e=G.drawRange,ae=G.attributes.position;let gn=_e.start*ge,Un=(_e.start+_e.count)*ge;vt!==null&&(gn=Math.max(gn,vt.start*ge),Un=Math.min(Un,(vt.start+vt.count)*ge)),ie!==null?(gn=Math.max(gn,0),Un=Math.min(Un,ie.count)):ae!=null&&(gn=Math.max(gn,0),Un=Math.min(Un,ae.count));const Kn=Un-gn;if(Kn<0||Kn===1/0)return;Rn.setup(k,q,te,G,ie);let As,fn=Qt;if(ie!==null&&(As=st.get(ie),fn=Ke,fn.setIndex(As)),k.isMesh)q.wireframe===!0?(Et.setLineWidth(q.wireframeLinewidth*lt()),fn.setMode(P.LINES)):fn.setMode(P.TRIANGLES);else if(k.isLine){let le=q.linewidth;le===void 0&&(le=1),Et.setLineWidth(le*lt()),k.isLineSegments?fn.setMode(P.LINES):k.isLineLoop?fn.setMode(P.LINE_LOOP):fn.setMode(P.LINE_STRIP)}else k.isPoints?fn.setMode(P.POINTS):k.isSprite&&fn.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)fn.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(bt.get("WEBGL_multi_draw"))fn.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const le=k._multiDrawStarts,Ni=k._multiDrawCounts,dn=k._multiDrawCount,zs=ie?st.get(ie).bytesPerElement:1,Wa=zt.get(q).currentProgram.getUniforms();for(let Es=0;Es<dn;Es++)Wa.setValue(P,"_gl_DrawID",Es),fn.render(le[Es]/zs,Ni[Es])}else if(k.isInstancedMesh)fn.renderInstances(gn,Kn,k.count);else if(G.isInstancedBufferGeometry){const le=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ni=Math.min(G.instanceCount,le);fn.renderInstances(gn,Kn,Ni)}else fn.render(gn,Kn)};function hn(A,z,G){A.transparent===!0&&A.side===we&&A.forceSinglePass===!1?(A.side=Tt,A.needsUpdate=!0,Wl(A,z,G),A.side=Fe,A.needsUpdate=!0,Wl(A,z,G),A.side=we):Wl(A,z,G)}this.compile=function(A,z,G=null){G===null&&(G=A),g=Ze.get(G),g.init(z),M.push(g),G.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),A!==G&&A.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(g.pushLight(k),k.castShadow&&g.pushShadow(k))}),g.setupLights();const q=new Set;return A.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const vt=k.material;if(vt)if(Array.isArray(vt))for(let Ft=0;Ft<vt.length;Ft++){const te=vt[Ft];hn(te,G,k),q.add(te)}else hn(vt,G,k),q.add(vt)}),M.pop(),g=null,q},this.compileAsync=function(A,z,G=null){const q=this.compile(A,z,G);return new Promise(k=>{function vt(){if(q.forEach(function(Ft){zt.get(Ft).currentProgram.isReady()&&q.delete(Ft)}),q.size===0){k(A);return}setTimeout(vt,10)}bt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ds=null;function mr(A){ds&&ds(A)}function ed(){sa.stop()}function nd(){sa.start()}const sa=new su;sa.setAnimationLoop(mr),typeof self<"u"&&sa.setContext(self),this.setAnimationLoop=function(A){ds=A,tt.setAnimationLoop(A),A===null?sa.stop():sa.start()},tt.addEventListener("sessionstart",ed),tt.addEventListener("sessionend",nd),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(z),z=tt.getCamera()),A.isScene===!0&&A.onBeforeRender(_,A,z,T),g=Ze.get(A,M.length),g.init(z),M.push(g),Pt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),sn.setFromProjectionMatrix(Pt),gt=this.localClippingEnabled,it=xt.init(this.clippingPlanes,gt),x=Wt.get(A,p.length),x.init(),p.push(x),tt.enabled===!0&&tt.isPresenting===!0){const vt=_.xr.getDepthSensingMesh();vt!==null&&wh(vt,z,-1/0,_.sortObjects)}wh(A,z,0,_.sortObjects),x.finish(),_.sortObjects===!0&&x.sort(et,Ut),Ve=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Ve&&Me.addToRenderList(x,A),this.info.render.frame++,it===!0&&xt.beginShadows();const G=g.state.shadowsArray;Xt.render(G,A,z),it===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=x.opaque,k=x.transmissive;if(g.setupLights(),z.isArrayCamera){const vt=z.cameras;if(k.length>0)for(let Ft=0,te=vt.length;Ft<te;Ft++){const ie=vt[Ft];sd(q,k,A,ie)}Ve&&Me.render(A);for(let Ft=0,te=vt.length;Ft<te;Ft++){const ie=vt[Ft];id(x,A,ie,ie.viewport)}}else k.length>0&&sd(q,k,A,z),Ve&&Me.render(A),id(x,A,z);T!==null&&(C.updateMultisampleRenderTarget(T),C.updateRenderTargetMipmap(T)),A.isScene===!0&&A.onAfterRender(_,A,z),Rn.resetDefaultState(),D=-1,Z=null,M.pop(),M.length>0?(g=M[M.length-1],it===!0&&xt.setGlobalState(_.clippingPlanes,g.state.camera)):g=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function wh(A,z,G,q){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)G=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||sn.intersectsSprite(A)){q&&de.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Pt);const Ft=rt.update(A),te=A.material;te.visible&&x.push(A,Ft,te,G,de.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||sn.intersectsObject(A))){const Ft=rt.update(A),te=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),de.copy(A.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),de.copy(Ft.boundingSphere.center)),de.applyMatrix4(A.matrixWorld).applyMatrix4(Pt)),Array.isArray(te)){const ie=Ft.groups;for(let ge=0,_e=ie.length;ge<_e;ge++){const ae=ie[ge],gn=te[ae.materialIndex];gn&&gn.visible&&x.push(A,Ft,gn,G,de.z,ae)}}else te.visible&&x.push(A,Ft,te,G,de.z,null)}}const vt=A.children;for(let Ft=0,te=vt.length;Ft<te;Ft++)wh(vt[Ft],z,G,q)}function id(A,z,G,q){const k=A.opaque,vt=A.transmissive,Ft=A.transparent;g.setupLightsView(G),it===!0&&xt.setGlobalState(_.clippingPlanes,G),q&&Et.viewport(y.copy(q)),k.length>0&&Gl(k,z,G),vt.length>0&&Gl(vt,z,G),Ft.length>0&&Gl(Ft,z,G),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function sd(A,z,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[q.id]===void 0&&(g.state.transmissionRenderTarget[q.id]=new Us(1,1,{generateMipmaps:!0,type:bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float")?Oi:re,minFilter:ln,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:cn.workingColorSpace}));const vt=g.state.transmissionRenderTarget[q.id],Ft=q.viewport||y;vt.setSize(Ft.z,Ft.w);const te=_.getRenderTarget();_.setRenderTarget(vt),_.getClearColor(X),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),Ve&&Me.render(G);const ie=_.toneMapping;_.toneMapping=Tn;const ge=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),g.setupLightsView(q),it===!0&&xt.setGlobalState(_.clippingPlanes,q),Gl(A,G,q),C.updateMultisampleRenderTarget(vt),C.updateRenderTargetMipmap(vt),bt.has("WEBGL_multisampled_render_to_texture")===!1){let _e=!1;for(let ae=0,gn=z.length;ae<gn;ae++){const Un=z[ae],Kn=Un.object,As=Un.geometry,fn=Un.material,le=Un.group;if(fn.side===we&&Kn.layers.test(q.layers)){const Ni=fn.side;fn.side=Tt,fn.needsUpdate=!0,rd(Kn,G,q,As,fn,le),fn.side=Ni,fn.needsUpdate=!0,_e=!0}}_e===!0&&(C.updateMultisampleRenderTarget(vt),C.updateRenderTargetMipmap(vt))}_.setRenderTarget(te),_.setClearColor(X,K),ge!==void 0&&(q.viewport=ge),_.toneMapping=ie}function Gl(A,z,G){const q=z.isScene===!0?z.overrideMaterial:null;for(let k=0,vt=A.length;k<vt;k++){const Ft=A[k],te=Ft.object,ie=Ft.geometry,ge=q===null?Ft.material:q,_e=Ft.group;te.layers.test(G.layers)&&rd(te,z,G,ie,ge,_e)}}function rd(A,z,G,q,k,vt){A.onBeforeRender(_,z,G,q,k,vt),A.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),k.onBeforeRender(_,z,G,q,A,vt),k.transparent===!0&&k.side===we&&k.forceSinglePass===!1?(k.side=Tt,k.needsUpdate=!0,_.renderBufferDirect(G,z,q,k,A,vt),k.side=Fe,k.needsUpdate=!0,_.renderBufferDirect(G,z,q,k,A,vt),k.side=we):_.renderBufferDirect(G,z,q,k,A,vt),A.onAfterRender(_,z,G,q,k,vt)}function Wl(A,z,G){z.isScene!==!0&&(z=Te);const q=zt.get(A),k=g.state.lights,vt=g.state.shadowsArray,Ft=k.state.version,te=ne.getParameters(A,k.state,vt,z,G),ie=ne.getProgramCacheKey(te);let ge=q.programs;q.environment=A.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(A.isMeshStandardMaterial?H:b).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,ge===void 0&&(A.addEventListener("dispose",tn),ge=new Map,q.programs=ge);let _e=ge.get(ie);if(_e!==void 0){if(q.currentProgram===_e&&q.lightsStateVersion===Ft)return od(A,te),_e}else te.uniforms=ne.getUniforms(A),A.onBeforeCompile(te,_),_e=ne.acquireProgram(te,ie),ge.set(ie,_e),q.uniforms=te.uniforms;const ae=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ae.clippingPlanes=xt.uniform),od(A,te),q.needsLights=tv(A),q.lightsStateVersion=Ft,q.needsLights&&(ae.ambientLightColor.value=k.state.ambient,ae.lightProbe.value=k.state.probe,ae.directionalLights.value=k.state.directional,ae.directionalLightShadows.value=k.state.directionalShadow,ae.spotLights.value=k.state.spot,ae.spotLightShadows.value=k.state.spotShadow,ae.rectAreaLights.value=k.state.rectArea,ae.ltc_1.value=k.state.rectAreaLTC1,ae.ltc_2.value=k.state.rectAreaLTC2,ae.pointLights.value=k.state.point,ae.pointLightShadows.value=k.state.pointShadow,ae.hemisphereLights.value=k.state.hemi,ae.directionalShadowMap.value=k.state.directionalShadowMap,ae.directionalShadowMatrix.value=k.state.directionalShadowMatrix,ae.spotShadowMap.value=k.state.spotShadowMap,ae.spotLightMatrix.value=k.state.spotLightMatrix,ae.spotLightMap.value=k.state.spotLightMap,ae.pointShadowMap.value=k.state.pointShadowMap,ae.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=_e,q.uniformsList=null,_e}function ad(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=jo.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function od(A,z){const G=zt.get(A);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function j_(A,z,G,q,k){z.isScene!==!0&&(z=Te),C.resetTextureUnits();const vt=z.fog,Ft=q.isMeshStandardMaterial?z.environment:null,te=T===null?_.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Ws,ie=(q.isMeshStandardMaterial?H:b).get(q.envMap||Ft),ge=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,_e=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ae=!!G.morphAttributes.position,gn=!!G.morphAttributes.normal,Un=!!G.morphAttributes.color;let Kn=Tn;q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Kn=_.toneMapping);const As=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,fn=As!==void 0?As.length:0,le=zt.get(q),Ni=g.state.lights;if(it===!0&&(gt===!0||A!==Z)){const Ls=A===Z&&q.id===D;xt.setState(q,A,Ls)}let dn=!1;q.version===le.__version?(le.needsLights&&le.lightsStateVersion!==Ni.state.version||le.outputColorSpace!==te||k.isBatchedMesh&&le.batching===!1||!k.isBatchedMesh&&le.batching===!0||k.isBatchedMesh&&le.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&le.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&le.instancing===!1||!k.isInstancedMesh&&le.instancing===!0||k.isSkinnedMesh&&le.skinning===!1||!k.isSkinnedMesh&&le.skinning===!0||k.isInstancedMesh&&le.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&le.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&le.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&le.instancingMorph===!1&&k.morphTexture!==null||le.envMap!==ie||q.fog===!0&&le.fog!==vt||le.numClippingPlanes!==void 0&&(le.numClippingPlanes!==xt.numPlanes||le.numIntersection!==xt.numIntersection)||le.vertexAlphas!==ge||le.vertexTangents!==_e||le.morphTargets!==ae||le.morphNormals!==gn||le.morphColors!==Un||le.toneMapping!==Kn||le.morphTargetsCount!==fn)&&(dn=!0):(dn=!0,le.__version=q.version);let zs=le.currentProgram;dn===!0&&(zs=Wl(q,z,k));let Wa=!1,Es=!1,Ah=!1;const si=zs.getUniforms(),Cr=le.uniforms;if(Et.useProgram(zs.program)&&(Wa=!0,Es=!0,Ah=!0),q.id!==D&&(D=q.id,Es=!0),Wa||Z!==A){pt.reverseDepthBuffer?(Jt.copy(A.projectionMatrix),Id(Jt),Ld(Jt),si.setValue(P,"projectionMatrix",Jt)):si.setValue(P,"projectionMatrix",A.projectionMatrix),si.setValue(P,"viewMatrix",A.matrixWorldInverse);const Ls=si.map.cameraPosition;Ls!==void 0&&Ls.setValue(P,me.setFromMatrixPosition(A.matrixWorld)),pt.logarithmicDepthBuffer&&si.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&si.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),Z!==A&&(Z=A,Es=!0,Ah=!0)}if(k.isSkinnedMesh){si.setOptional(P,k,"bindMatrix"),si.setOptional(P,k,"bindMatrixInverse");const Ls=k.skeleton;Ls&&(Ls.boneTexture===null&&Ls.computeBoneTexture(),si.setValue(P,"boneTexture",Ls.boneTexture,C))}k.isBatchedMesh&&(si.setOptional(P,k,"batchingTexture"),si.setValue(P,"batchingTexture",k._matricesTexture,C),si.setOptional(P,k,"batchingIdTexture"),si.setValue(P,"batchingIdTexture",k._indirectTexture,C),si.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&si.setValue(P,"batchingColorTexture",k._colorsTexture,C));const Eh=G.morphAttributes;if((Eh.position!==void 0||Eh.normal!==void 0||Eh.color!==void 0)&&Se.update(k,G,zs),(Es||le.receiveShadow!==k.receiveShadow)&&(le.receiveShadow=k.receiveShadow,si.setValue(P,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Cr.envMap.value=ie,Cr.flipEnvMap.value=ie.isCubeTexture&&ie.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(Cr.envMapIntensity.value=z.environmentIntensity),Es&&(si.setValue(P,"toneMappingExposure",_.toneMappingExposure),le.needsLights&&$_(Cr,Ah),vt&&q.fog===!0&&Rt.refreshFogUniforms(Cr,vt),Rt.refreshMaterialUniforms(Cr,q,mt,W,g.state.transmissionRenderTarget[A.id]),jo.upload(P,ad(le),Cr,C)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(jo.upload(P,ad(le),Cr,C),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&si.setValue(P,"center",k.center),si.setValue(P,"modelViewMatrix",k.modelViewMatrix),si.setValue(P,"normalMatrix",k.normalMatrix),si.setValue(P,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ls=q.uniformsGroups;for(let Th=0,ev=Ls.length;Th<ev;Th++){const ld=Ls[Th];B.update(ld,zs),B.bind(ld,zs)}}return zs}function $_(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function tv(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(A,z,G){zt.get(A.texture).__webglTexture=z,zt.get(A.depthTexture).__webglTexture=G;const q=zt.get(A);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=G===void 0,q.__autoAllocateDepthBuffer||bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,z){const G=zt.get(A);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,G=0){T=A,U=z,E=G;let q=!0,k=null,vt=!1,Ft=!1;if(A){const ie=zt.get(A);if(ie.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(ie.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(ie.__hasExternalTextures)C.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ae=A.depthTexture;if(ie.__boundDepthTexture!==ae){if(ae!==null&&zt.has(ae)&&(A.width!==ae.image.width||A.height!==ae.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const ge=A.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(Ft=!0);const _e=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(_e[z])?k=_e[z][G]:k=_e[z],vt=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?k=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(_e)?k=_e[G]:k=_e,y.copy(A.viewport),w.copy(A.scissor),Y=A.scissorTest}else y.copy(Ot).multiplyScalar(mt).floor(),w.copy(Bt).multiplyScalar(mt).floor(),Y=Xe;if(Et.bindFramebuffer(P.FRAMEBUFFER,k)&&q&&Et.drawBuffers(A,k),Et.viewport(y),Et.scissor(w),Et.setScissorTest(Y),vt){const ie=zt.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+z,ie.__webglTexture,G)}else if(Ft){const ie=zt.get(A.texture),ge=z||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,ie.__webglTexture,G||0,ge)}D=-1},this.readRenderTargetPixels=function(A,z,G,q,k,vt,Ft){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let te=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(te=te[Ft]),te){Et.bindFramebuffer(P.FRAMEBUFFER,te);try{const ie=A.texture,ge=ie.format,_e=ie.type;if(!pt.textureFormatReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(_e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-q&&G>=0&&G<=A.height-k&&P.readPixels(z,G,q,k,Pe.convert(ge),Pe.convert(_e),vt)}finally{const ie=T!==null?zt.get(T).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(A,z,G,q,k,vt,Ft){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let te=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(te=te[Ft]),te){const ie=A.texture,ge=ie.format,_e=ie.type;if(!pt.textureFormatReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(_e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=A.width-q&&G>=0&&G<=A.height-k){Et.bindFramebuffer(P.FRAMEBUFFER,te);const ae=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,ae),P.bufferData(P.PIXEL_PACK_BUFFER,vt.byteLength,P.STREAM_READ),P.readPixels(z,G,q,k,Pe.convert(ge),Pe.convert(_e),0);const gn=T!==null?zt.get(T).__webglFramebuffer:null;Et.bindFramebuffer(P.FRAMEBUFFER,gn);const Un=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Pd(P,Un,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,ae),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,vt),P.deleteBuffer(ae),P.deleteSync(Un),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,z=null,G=0){A.isTexture!==!0&&(Ro("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,A=arguments[1]);const q=Math.pow(2,-G),k=Math.floor(A.image.width*q),vt=Math.floor(A.image.height*q),Ft=z!==null?z.x:0,te=z!==null?z.y:0;C.setTexture2D(A,0),P.copyTexSubImage2D(P.TEXTURE_2D,G,0,0,Ft,te,k,vt),Et.unbindTexture()},this.copyTextureToTexture=function(A,z,G=null,q=null,k=0){A.isTexture!==!0&&(Ro("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1],z=arguments[2],k=arguments[3]||0,G=null);let vt,Ft,te,ie,ge,_e;G!==null?(vt=G.max.x-G.min.x,Ft=G.max.y-G.min.y,te=G.min.x,ie=G.min.y):(vt=A.image.width,Ft=A.image.height,te=0,ie=0),q!==null?(ge=q.x,_e=q.y):(ge=0,_e=0);const ae=Pe.convert(z.format),gn=Pe.convert(z.type);C.setTexture2D(z,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);const Un=P.getParameter(P.UNPACK_ROW_LENGTH),Kn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),As=P.getParameter(P.UNPACK_SKIP_PIXELS),fn=P.getParameter(P.UNPACK_SKIP_ROWS),le=P.getParameter(P.UNPACK_SKIP_IMAGES),Ni=A.isCompressedTexture?A.mipmaps[k]:A.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Ni.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ni.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,te),P.pixelStorei(P.UNPACK_SKIP_ROWS,ie),A.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,k,ge,_e,vt,Ft,ae,gn,Ni.data):A.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,k,ge,_e,Ni.width,Ni.height,ae,Ni.data):P.texSubImage2D(P.TEXTURE_2D,k,ge,_e,vt,Ft,ae,gn,Ni),P.pixelStorei(P.UNPACK_ROW_LENGTH,Un),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Kn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,As),P.pixelStorei(P.UNPACK_SKIP_ROWS,fn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,le),k===0&&z.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),Et.unbindTexture()},this.copyTextureToTexture3D=function(A,z,G=null,q=null,k=0){A.isTexture!==!0&&(Ro("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,q=arguments[1]||null,A=arguments[2],z=arguments[3],k=arguments[4]||0);let vt,Ft,te,ie,ge,_e,ae,gn,Un;const Kn=A.isCompressedTexture?A.mipmaps[k]:A.image;G!==null?(vt=G.max.x-G.min.x,Ft=G.max.y-G.min.y,te=G.max.z-G.min.z,ie=G.min.x,ge=G.min.y,_e=G.min.z):(vt=Kn.width,Ft=Kn.height,te=Kn.depth,ie=0,ge=0,_e=0),q!==null?(ae=q.x,gn=q.y,Un=q.z):(ae=0,gn=0,Un=0);const As=Pe.convert(z.format),fn=Pe.convert(z.type);let le;if(z.isData3DTexture)C.setTexture3D(z,0),le=P.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)C.setTexture2DArray(z,0),le=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,z.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,z.unpackAlignment);const Ni=P.getParameter(P.UNPACK_ROW_LENGTH),dn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),zs=P.getParameter(P.UNPACK_SKIP_PIXELS),Wa=P.getParameter(P.UNPACK_SKIP_ROWS),Es=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Kn.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Kn.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ie),P.pixelStorei(P.UNPACK_SKIP_ROWS,ge),P.pixelStorei(P.UNPACK_SKIP_IMAGES,_e),A.isDataTexture||A.isData3DTexture?P.texSubImage3D(le,k,ae,gn,Un,vt,Ft,te,As,fn,Kn.data):z.isCompressedArrayTexture?P.compressedTexSubImage3D(le,k,ae,gn,Un,vt,Ft,te,As,Kn.data):P.texSubImage3D(le,k,ae,gn,Un,vt,Ft,te,As,fn,Kn),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ni),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,dn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,zs),P.pixelStorei(P.UNPACK_SKIP_ROWS,Wa),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Es),k===0&&z.generateMipmaps&&P.generateMipmap(le),Et.unbindTexture()},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),Et.unbindTexture()},this.resetState=function(){U=0,E=0,T=null,Et.reset(),Rn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ir}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===qa?"display-p3":"srgb",e.unpackColorSpace=cn.workingColorSpace===v?"display-p3":"srgb"}}class tl{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Dt(t),this.density=e}clone(){return new tl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Oc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Dt(t),this.near=e,this.far=n}clone(){return new Oc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Nu extends $e{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ms,this.environmentIntensity=1,this.environmentRotation=new Ms,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Bc{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ua,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ts=new R;class Ua{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ts.fromBufferAttribute(this,e),ts.applyMatrix4(t),this.setXYZ(e,ts.x,ts.y,ts.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ts.fromBufferAttribute(this,e),ts.applyNormalMatrix(t),this.setXYZ(e,ts.x,ts.y,ts.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ts.fromBufferAttribute(this,e),ts.transformDirection(t),this.setXYZ(e,ts.x,ts.y,ts.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ji(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ji(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ji(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ji(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Re(e,this.array),n=Re(n,this.array),i=Re(i,this.array),r=Re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ua(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class zc extends ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Na;const ro=new R,Fa=new R,Oa=new R,Ba=new at,ao=new at,Fu=new fe,el=new R,oo=new R,nl=new R,Ou=new at,kc=new at,Bu=new at;class zu extends $e{constructor(t=new zc){if(super(),this.isSprite=!0,this.type="Sprite",Na===void 0){Na=new Ue;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bc(e,5);Na.setIndex([0,1,2,0,2,3]),Na.setAttribute("position",new Ua(n,3,0,!1)),Na.setAttribute("uv",new Ua(n,2,3,!1))}this.geometry=Na,this.material=t,this.center=new at(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fa.setFromMatrixScale(this.matrixWorld),Fu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Oa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fa.multiplyScalar(-Oa.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const a=this.center;il(el.set(-.5,-.5,0),Oa,a,Fa,i,r),il(oo.set(.5,-.5,0),Oa,a,Fa,i,r),il(nl.set(.5,.5,0),Oa,a,Fa,i,r),Ou.set(0,0),kc.set(1,0),Bu.set(1,1);let o=t.ray.intersectTriangle(el,oo,nl,!1,ro);if(o===null&&(il(oo.set(-.5,.5,0),Oa,a,Fa,i,r),kc.set(0,1),o=t.ray.intersectTriangle(el,nl,oo,!1,ro),o===null))return;const l=t.ray.origin.distanceTo(ro);l<t.near||l>t.far||e.push({distance:l,point:ro.clone(),uv:Ss.getInterpolation(ro,el,oo,nl,Ou,kc,Bu,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function il(s,t,e,n,i,r){Ba.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ao.x=r*Ba.x-i*Ba.y,ao.y=i*Ba.x+r*Ba.y):ao.copy(Ba),s.copy(t),s.x+=ao.x,s.y+=ao.y,s.applyMatrix4(Fu)}const sl=new R,ku=new R;class hx extends $e{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);const e=t.levels;for(let n=0,i=e.length;n<i;n++){const r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);const i=this.levels;let r;for(r=0;r<i.length&&!(e<i[r].distance);r++);return i.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){const e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){const i=e.splice(n,1);return this.remove(i[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){const e=this.levels;if(e.length>0){let n,i;for(n=1,i=e.length;n<i;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){sl.setFromMatrixPosition(this.matrixWorld);const i=t.ray.origin.distanceTo(sl);this.getObjectForDistance(i).raycast(t,e)}}update(t){const e=this.levels;if(e.length>1){sl.setFromMatrixPosition(t.matrixWorld),ku.setFromMatrixPosition(this.matrixWorld);const n=sl.distanceTo(ku)/t.zoom;e[0].object.visible=!0;let i,r;for(i=1,r=e.length;i<r;i++){let a=e[i].distance;if(e[i].object.visible&&(a-=a*e[i].hysteresis),n>=a)e[i-1].object.visible=!1,e[i].object.visible=!0;else break}for(this._currentLevel=i-1;i<r;i++)e[i].object.visible=!1}}toJSON(t){const e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];const n=this.levels;for(let i=0,r=n.length;i<r;i++){const a=n[i];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}}const Vu=new R,Hu=new je,Gu=new je,ux=new R,Wu=new fe,rl=new R,Vc=new Qi,Xu=new fe,Hc=new to;class fx extends pi{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Kt,this.bindMatrix=new fe,this.bindMatrixInverse=new fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new cs),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,rl),this.boundingBox.expandByPoint(rl)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,rl),this.boundingSphere.expandByPoint(rl)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vc.copy(this.boundingSphere),Vc.applyMatrix4(i),t.ray.intersectsSphere(Vc)!==!1&&(Xu.copy(i).invert(),Hc.copy(t.ray).applyMatrix4(Xu),!(this.boundingBox!==null&&Hc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Hc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new je,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Kt?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Ae?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;Hu.fromBufferAttribute(i.attributes.skinIndex,t),Gu.fromBufferAttribute(i.attributes.skinWeight,t),Vu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=Gu.getComponent(r);if(a!==0){const o=Hu.getComponent(r);Wu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(ux.copy(Vu).applyMatrix4(Wu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class qu extends $e{constructor(){super(),this.isBone=!0,this.type="Bone"}}class ur extends ni{constructor(t=null,e=1,n=1,i,r,a,o,l,c=on,h=on,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Yu=new fe,dx=new fe;class Gc{constructor(t=[],e=[]){this.uuid=vs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new fe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new fe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:dx;Yu.multiplyMatrices(o,e[r]),Yu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Gc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new ur(e,t,t,qt,hi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new qu),this.bones.push(a),this.boneInverses.push(new fe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class lo extends wn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const za=new fe,Zu=new fe,al=[],Ku=new cs,px=new fe,co=new pi,ho=new Qi;class Ju extends pi{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,px)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,za),Ku.copy(t.boundingBox).applyMatrix4(za),this.boundingBox.union(Ku)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,za),ho.copy(t.boundingSphere).applyMatrix4(za),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),t.ray.intersectsSphere(ho)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,za),Zu.multiplyMatrices(n,za),co.matrixWorld=Zu,co.raycast(t,al);for(let a=0,o=al.length;a<o;a++){const l=al[a];l.instanceId=r,l.object=this,e.push(l)}al.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(i*this.count),i,this.count,xn,hi));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=i*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}function mx(s,t){return s.z-t.z}function gx(s,t){return t.z-s.z}class xx{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n){const i=this.pool,r=this.list;this.index>=i.length&&i.push({start:-1,count:-1,z:-1,index:-1});const a=i[this.index];r.push(a),this.index++,a.start=t.start,a.count=t.count,a.z=e,a.index=n}reset(){this.list.length=0,this.index=0}}const wr=new fe,Wc=new fe,_x=new fe,vx=new Dt(1,1,1),Qu=new fe,Xc=new Zo,ol=new cs,qr=new Qi,uo=new R,ju=new R,yx=new R,qc=new xx,Gi=new pi,ll=[];function Mx(s,t,e=0){const n=t.itemSize;if(s.isInterleavedBufferAttribute||s.array.constructor!==t.array.constructor){const i=s.count;for(let r=0;r<i;r++)for(let a=0;a<n;a++)t.setComponent(r+e,a,s.getComponent(r,a))}else t.array.set(s.array,e*n);t.needsUpdate=!0}class Sx extends pi{get maxInstanceCount(){return this._maxInstanceCount}constructor(t,e,n=e*2,i){super(new Ue,i),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawInfo=[],this._availableInstanceIds=[],this._drawRanges=[],this._reservedRanges=[],this._bounds=[],this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawInstances=null,this._visibilityChanged=!0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4),n=new ur(e,t,t,qt,hi);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Uint32Array(t*t),n=new ur(e,t,t,vi,Ye);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);const e=new Float32Array(t*t*4).fill(1),n=new ur(e,t,t,qt,hi);n.colorSpace=cn.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){const e=this.geometry,n=this._maxVertexCount,i=this._maxIndexCount;if(this._geometryInitialized===!1){for(const r in t.attributes){const a=t.getAttribute(r),{array:o,itemSize:l,normalized:c}=a,h=new o.constructor(n*l),u=new wn(h,l,c);e.setAttribute(r,u)}if(t.getIndex()!==null){const r=n>65535?new Uint32Array(i):new Uint16Array(i);e.setIndex(new wn(r,1))}this._geometryInitialized=!0}}_validateGeometry(t){const e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('BatchedMesh: All geometries must consistently have "index".');for(const n in e.attributes){if(!t.hasAttribute(n))throw new Error(`BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);const i=t.getAttribute(n),r=e.getAttribute(n);if(i.itemSize!==r.itemSize||i.normalized!==r.normalized)throw new Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);const t=this.boundingBox,e=this._drawInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;const r=e[n].geometryIndex;this.getMatrixAt(n,wr),this.getBoundingBoxAt(r,ol).applyMatrix4(wr),t.union(ol)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);const t=this.boundingSphere,e=this._drawInfo;t.makeEmpty();for(let n=0,i=e.length;n<i;n++){if(e[n].active===!1)continue;const r=e[n].geometryIndex;this.getMatrixAt(n,wr),this.getBoundingSphereAt(r,qr).applyMatrix4(wr),t.union(qr)}}addInstance(t){if(this._drawInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("BatchedMesh: Maximum item count reached.");const n={visible:!0,active:!0,geometryIndex:t};let i=null;this._availableInstanceIds.length>0?(i=this._availableInstanceIds.pop(),this._drawInfo[i]=n):(i=this._drawInfo.length,this._drawInfo.push(n));const r=this._matricesTexture,a=r.image.data;_x.toArray(a,i*16),r.needsUpdate=!0;const o=this._colorsTexture;return o&&(vx.toArray(o.image.data,i*4),o.needsUpdate=!0),i}addGeometry(t,e=-1,n=-1){if(this._initializeGeometry(t),this._validateGeometry(t),this._drawInfo.length>=this._maxInstanceCount)throw new Error("BatchedMesh: Maximum item count reached.");const i={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1};let r=null;const a=this._reservedRanges,o=this._drawRanges,l=this._bounds;this._geometryCount!==0&&(r=a[a.length-1]),e===-1?i.vertexCount=t.getAttribute("position").count:i.vertexCount=e,r===null?i.vertexStart=0:i.vertexStart=r.vertexStart+r.vertexCount;const c=t.getIndex(),h=c!==null;if(h&&(n===-1?i.indexCount=c.count:i.indexCount=n,r===null?i.indexStart=0:i.indexStart=r.indexStart+r.indexCount),i.indexStart!==-1&&i.indexStart+i.indexCount>this._maxIndexCount||i.vertexStart+i.vertexCount>this._maxVertexCount)throw new Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");const u=this._geometryCount;return this._geometryCount++,a.push(i),o.push({start:h?i.indexStart:i.vertexStart,count:-1}),l.push({boxInitialized:!1,box:new cs,sphereInitialized:!1,sphere:new Qi}),this.setGeometryAt(u,t),u}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);const n=this.geometry,i=n.getIndex()!==null,r=n.getIndex(),a=e.getIndex(),o=this._reservedRanges[t];if(i&&a.count>o.indexCount||e.attributes.position.count>o.vertexCount)throw new Error("BatchedMesh: Reserved space not large enough for provided geometry.");const l=o.vertexStart,c=o.vertexCount;for(const d in n.attributes){const m=e.getAttribute(d),x=n.getAttribute(d);Mx(m,x,l);const g=m.itemSize;for(let p=m.count,M=c;p<M;p++){const _=l+p;for(let S=0;S<g;S++)x.setComponent(_,S,0)}x.needsUpdate=!0,x.addUpdateRange(l*g,c*g)}if(i){const d=o.indexStart;for(let m=0;m<a.count;m++)r.setX(d+m,l+a.getX(m));for(let m=a.count,x=o.indexCount;m<x;m++)r.setX(d+m,l);r.needsUpdate=!0,r.addUpdateRange(d,o.indexCount)}const h=this._bounds[t];e.boundingBox!==null?(h.box.copy(e.boundingBox),h.boxInitialized=!0):h.boxInitialized=!1,e.boundingSphere!==null?(h.sphere.copy(e.boundingSphere),h.sphereInitialized=!0):h.sphereInitialized=!1;const u=this._drawRanges[t],f=e.getAttribute("position");return u.count=i?a.count:f.count,this._visibilityChanged=!0,t}deleteInstance(t){const e=this._drawInfo;return t>=e.length||e[t].active===!1?this:(e[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this)}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;const n=this._bounds[t],i=n.box,r=this.geometry;if(n.boxInitialized===!1){i.makeEmpty();const a=r.index,o=r.attributes.position,l=this._drawRanges[t];for(let c=l.start,h=l.start+l.count;c<h;c++){let u=c;a&&(u=a.getX(u)),i.expandByPoint(uo.fromBufferAttribute(o,u))}n.boxInitialized=!0}return e.copy(i),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;const n=this._bounds[t],i=n.sphere,r=this.geometry;if(n.sphereInitialized===!1){i.makeEmpty(),this.getBoundingBoxAt(t,ol),ol.getCenter(i.center);const a=r.index,o=r.attributes.position,l=this._drawRanges[t];let c=0;for(let h=l.start,u=l.start+l.count;h<u;h++){let f=h;a&&(f=a.getX(f)),uo.fromBufferAttribute(o,f),c=Math.max(c,i.center.distanceToSquared(uo))}i.radius=Math.sqrt(c),n.sphereInitialized=!0}return e.copy(i),e}setMatrixAt(t,e){const n=this._drawInfo,i=this._matricesTexture,r=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?this:(e.toArray(r,t*16),i.needsUpdate=!0,this)}getMatrixAt(t,e){const n=this._drawInfo,i=this._matricesTexture.image.data;return t>=n.length||n[t].active===!1?null:e.fromArray(i,t*16)}setColorAt(t,e){this._colorsTexture===null&&this._initColorsTexture();const n=this._colorsTexture,i=this._colorsTexture.image.data,r=this._drawInfo;return t>=r.length||r[t].active===!1?this:(e.toArray(i,t*4),n.needsUpdate=!0,this)}getColorAt(t,e){const n=this._colorsTexture.image.data,i=this._drawInfo;return t>=i.length||i[t].active===!1?null:e.fromArray(n,t*4)}setVisibleAt(t,e){const n=this._drawInfo;return t>=n.length||n[t].active===!1||n[t].visible===e?this:(n[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){const e=this._drawInfo;return t>=e.length||e[t].active===!1?!1:e[t].visible}setGeometryIdAt(t,e){const n=this._drawInfo;return t>=n.length||n[t].active===!1||e<0||e>=this._geometryCount?null:(n[t].geometryIndex=e,this)}getGeometryIdAt(t){const e=this._drawInfo;return t>=e.length||e[t].active===!1?-1:e[t].geometryIndex}getGeometryRangeAt(t,e={}){if(t<0||t>=this._geometryCount)return null;const n=this._drawRanges[t];return e.start=n.start,e.count=n.count,e}raycast(t,e){const n=this._drawInfo,i=this._drawRanges,r=this.matrixWorld,a=this.geometry;Gi.material=this.material,Gi.geometry.index=a.index,Gi.geometry.attributes=a.attributes,Gi.geometry.boundingBox===null&&(Gi.geometry.boundingBox=new cs),Gi.geometry.boundingSphere===null&&(Gi.geometry.boundingSphere=new Qi);for(let o=0,l=n.length;o<l;o++){if(!n[o].visible||!n[o].active)continue;const c=n[o].geometryIndex,h=i[c];Gi.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(o,Gi.matrixWorld).premultiply(r),this.getBoundingBoxAt(c,Gi.geometry.boundingBox),this.getBoundingSphereAt(c,Gi.geometry.boundingSphere),Gi.raycast(t,ll);for(let u=0,f=ll.length;u<f;u++){const d=ll[u];d.object=this,d.batchId=o,e.push(d)}ll.length=0}Gi.material=null,Gi.geometry.index=null,Gi.geometry.attributes={},Gi.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._drawRanges=t._drawRanges.map(e=>({...e})),this._reservedRanges=t._reservedRanges.map(e=>({...e})),this._drawInfo=t._drawInfo.map(e=>({...e})),this._bounds=t._bounds.map(e=>({boxInitialized:e.boxInitialized,box:e.box.clone(),sphereInitialized:e.sphereInitialized,sphere:e.sphere.clone()})),this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._geometryCount=t._geometryCount,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this}onBeforeRender(t,e,n,i,r){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;const a=i.getIndex(),o=a===null?1:a.array.BYTES_PER_ELEMENT,l=this._drawInfo,c=this._multiDrawStarts,h=this._multiDrawCounts,u=this._drawRanges,f=this.perObjectFrustumCulled,d=this._indirectTexture,m=d.image.data;f&&(Qu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(this.matrixWorld),Xc.setFromProjectionMatrix(Qu,t.coordinateSystem));let x=0;if(this.sortObjects){Wc.copy(this.matrixWorld).invert(),uo.setFromMatrixPosition(n.matrixWorld).applyMatrix4(Wc),ju.set(0,0,-1).transformDirection(n.matrixWorld).transformDirection(Wc);for(let M=0,_=l.length;M<_;M++)if(l[M].visible&&l[M].active){const S=l[M].geometryIndex;this.getMatrixAt(M,wr),this.getBoundingSphereAt(S,qr).applyMatrix4(wr);let U=!1;if(f&&(U=!Xc.intersectsSphere(qr)),!U){const E=yx.subVectors(qr.center,uo).dot(ju);qc.push(u[S],E,M)}}const g=qc.list,p=this.customSort;p===null?g.sort(r.transparent?gx:mx):p.call(this,g,n);for(let M=0,_=g.length;M<_;M++){const S=g[M];c[x]=S.start*o,h[x]=S.count,m[x]=S.index,x++}qc.reset()}else for(let g=0,p=l.length;g<p;g++)if(l[g].visible&&l[g].active){const M=l[g].geometryIndex;let _=!1;if(f&&(this.getMatrixAt(g,wr),this.getBoundingSphereAt(M,qr).applyMatrix4(wr),_=!Xc.intersectsSphere(qr)),!_){const S=u[M];c[x]=S.start*o,h[x]=S.count,m[x]=g,x++}}d.needsUpdate=!0,this._multiDrawCount=x,this._visibilityChanged=!1}onBeforeShadow(t,e,n,i,r,a){this.onBeforeRender(t,null,i,r,a)}}class us extends ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Dt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const cl=new R,hl=new R,$u=new fe,fo=new to,ul=new Qi,Yc=new R,tf=new R;class Yr extends $e{constructor(t=new Ue,e=new us){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)cl.fromBufferAttribute(e,i-1),hl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=cl.distanceTo(hl);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ul.copy(n.boundingSphere),ul.applyMatrix4(i),ul.radius+=r,t.ray.intersectsSphere(ul)===!1)return;$u.copy(i).invert(),fo.copy(t.ray).applyMatrix4($u);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=c){const p=h.getX(x),M=h.getX(x+1),_=fl(this,t,fo,l,p,M);_&&e.push(_)}if(this.isLineLoop){const x=h.getX(m-1),g=h.getX(d),p=fl(this,t,fo,l,x,g);p&&e.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=c){const p=fl(this,t,fo,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){const x=fl(this,t,fo,l,m-1,d);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function fl(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(cl.fromBufferAttribute(a,i),hl.fromBufferAttribute(a,r),e.distanceSqToSegment(cl,hl,Yc,tf)>n)return;Yc.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Yc);if(!(l<t.near||l>t.far))return{distance:l,point:tf.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const ef=new R,nf=new R;class fr extends Yr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)ef.fromBufferAttribute(e,i),nf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+ef.distanceTo(nf);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class bx extends Yr{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Zc extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Dt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sf=new fe,Kc=new to,dl=new Qi,pl=new R;class rf extends $e{constructor(t=new Ue,e=new Zc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dl.copy(n.boundingSphere),dl.applyMatrix4(i),dl.radius+=r,t.ray.intersectsSphere(dl)===!1)return;sf.copy(i).invert(),Kc.copy(t.ray).applyMatrix4(sf);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let m=f,x=d;m<x;m++){const g=c.getX(m);pl.fromBufferAttribute(u,g),af(pl,g,l,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)pl.fromBufferAttribute(u,m),af(pl,m,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function af(s,t,e,n,i,r,a){const o=Kc.distanceSqToPoint(s);if(o<e){const l=new R;Kc.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class wx extends ni{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isVideoTexture=!0,this.minFilter=a!==void 0?a:ve,this.magFilter=r!==void 0?r:ve,this.generateMipmaps=!1;const h=this;function u(){h.needsUpdate=!0,t.requestVideoFrameCallback(u)}"requestVideoFrameCallback"in t&&t.requestVideoFrameCallback(u)}clone(){return new this.constructor(this.image).copy(this)}update(){const t=this.image;"requestVideoFrameCallback"in t===!1&&t.readyState>=t.HAVE_CURRENT_DATA&&(this.needsUpdate=!0)}}class Zv extends ni{constructor(t,e){super({width:t,height:e}),this.isFramebufferTexture=!0,this.magFilter=on,this.minFilter=on,this.generateMipmaps=!1,this.needsUpdate=!0}}class Jc extends ni{constructor(t,e,n,i,r,a,o,l,c,h,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class Kv extends Jc{constructor(t,e,n,i,r,a){super(t,e,n,r,a),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=un,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jv extends Jc{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Oe),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}}class Ax extends ni{constructor(t,e,n,i,r,a,o,l,c){super(t,e,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ys{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-a,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===a)return i/(r-1);const h=n[i],f=n[i+1]-h,d=(a-h)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),l=e||(a.isVector2?new at:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,i=[],r=[],a=[],o=new R,l=new fe;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Yn(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Yn(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Qc extends Ys{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new at){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ex extends Qc{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function jc(){let s=0,t=0,e=0,n=0;function i(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const ml=new R,$c=new jc,th=new jc,eh=new jc;class of extends Ys{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%r]:(ml.subVectors(i[0],i[1]).add(i[0]),c=ml);const u=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?h=i[(o+2)%r]:(ml.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ml),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),$c.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,x,g),th.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,x,g),eh.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&($c.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),th.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),eh.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set($c.calc(l),th.calc(l),eh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function lf(s,t,e,n,i){const r=(n-t)*.5,a=(i-e)*.5,o=s*s,l=s*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*s+e}function Tx(s,t){const e=1-s;return e*e*t}function Cx(s,t){return 2*(1-s)*s*t}function Rx(s,t){return s*s*t}function po(s,t,e,n){return Tx(s,t)+Cx(s,e)+Rx(s,n)}function Px(s,t){const e=1-s;return e*e*e*t}function Ix(s,t){const e=1-s;return 3*e*e*s*t}function Lx(s,t){return 3*(1-s)*s*s*t}function Dx(s,t){return s*s*s*t}function mo(s,t,e,n,i){return Px(s,t)+Ix(s,e)+Lx(s,n)+Dx(s,i)}class cf extends Ys{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mo(t,i.x,r.x,a.x,o.x),mo(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ux extends Ys{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(mo(t,i.x,r.x,a.x,o.x),mo(t,i.y,r.y,a.y,o.y),mo(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hf extends Ys{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Nx extends Ys{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uf extends Ys{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(po(t,i.x,r.x,a.x),po(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ff extends Ys{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(po(t,i.x,r.x,a.x),po(t,i.y,r.y,a.y),po(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nh extends Ys{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(lf(o,l.x,c.x,h.x,u.x),lf(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new at().fromArray(i))}return this}}var gl=Object.freeze({__proto__:null,ArcCurve:Ex,CatmullRomCurve3:of,CubicBezierCurve:cf,CubicBezierCurve3:Ux,EllipseCurve:Qc,LineCurve:hf,LineCurve3:Nx,QuadraticBezierCurve:uf,QuadraticBezierCurve3:ff,SplineCurve:nh});class Fx extends Ys{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new gl[i.type]().fromJSON(i))}return this}}class xo extends Fx{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new hf(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new uf(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){const o=new cf(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new nh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,a,o,l),this}absellipse(t,e,n,i,r,a,o,l){const c=new Qc(t,e,n,i,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class _o extends Ue{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Yn(i,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/e,u=new R,f=new at,d=new R,m=new R,x=new R;let g=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(x.x,x.y,x.z);break;default:g=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(m)}for(let M=0;M<=e;M++){const _=n+M*h*i,S=Math.sin(_),U=Math.cos(_);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*S,u.y=t[E].y,u.z=t[E].x*U,a.push(u.x,u.y,u.z),f.x=M/e,f.y=E/(t.length-1),o.push(f.x,f.y);const T=l[3*E+0]*S,D=l[3*E+1],Z=l[3*E+0]*U;c.push(T,D,Z)}}for(let M=0;M<e;M++)for(let _=0;_<t.length-1;_++){const S=_+M*t.length,U=S,E=S+t.length,T=S+t.length+1,D=S+1;r.push(U,E,D),r.push(T,D,E)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _o(t.points,t.segments,t.phiStart,t.phiLength)}}class ih extends _o{constructor(t=1,e=1,n=4,i=8){const r=new xo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new ih(t.radius,t.length,t.capSegments,t.radialSegments)}}class xl extends Ue{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new R,h=new at;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*i;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ka extends Ue{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],f=[],d=[];let m=0;const x=[],g=n/2;let p=0;M(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function M(){const S=new R,U=new R;let E=0;const T=(e-t)/n;for(let D=0;D<=r;D++){const Z=[],y=D/r,w=y*(e-t)+t;for(let Y=0;Y<=i;Y++){const X=Y/i,K=X*l+o,ut=Math.sin(K),W=Math.cos(K);U.x=w*ut,U.y=-y*n+g,U.z=w*W,u.push(U.x,U.y,U.z),S.set(ut,T,W).normalize(),f.push(S.x,S.y,S.z),d.push(X,1-y),Z.push(m++)}x.push(Z)}for(let D=0;D<i;D++)for(let Z=0;Z<r;Z++){const y=x[Z][D],w=x[Z+1][D],Y=x[Z+1][D+1],X=x[Z][D+1];t>0&&(h.push(y,w,X),E+=3),e>0&&(h.push(w,Y,X),E+=3)}c.addGroup(p,E,0),p+=E}function _(S){const U=m,E=new at,T=new R;let D=0;const Z=S===!0?t:e,y=S===!0?1:-1;for(let Y=1;Y<=i;Y++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;const w=m;for(let Y=0;Y<=i;Y++){const K=Y/i*l+o,ut=Math.cos(K),W=Math.sin(K);T.x=Z*W,T.y=g*y,T.z=Z*ut,u.push(T.x,T.y,T.z),f.push(0,y,0),E.x=ut*.5+.5,E.y=W*.5*y+.5,d.push(E.x,E.y),m++}for(let Y=0;Y<i;Y++){const X=U+Y,K=w+Y;S===!0?h.push(K,K+1,X):h.push(K+1,K,X),D+=3}c.addGroup(p,D,S===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ka(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class _l extends ka{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new _l(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zr extends Ue{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],a=[];o(i),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const _=new R,S=new R,U=new R;for(let E=0;E<e.length;E+=3)d(e[E+0],_),d(e[E+1],S),d(e[E+2],U),l(_,S,U,M)}function l(M,_,S,U){const E=U+1,T=[];for(let D=0;D<=E;D++){T[D]=[];const Z=M.clone().lerp(S,D/E),y=_.clone().lerp(S,D/E),w=E-D;for(let Y=0;Y<=w;Y++)Y===0&&D===E?T[D][Y]=Z:T[D][Y]=Z.clone().lerp(y,Y/w)}for(let D=0;D<E;D++)for(let Z=0;Z<2*(E-D)-1;Z++){const y=Math.floor(Z/2);Z%2===0?(f(T[D][y+1]),f(T[D+1][y]),f(T[D][y])):(f(T[D][y+1]),f(T[D+1][y+1]),f(T[D+1][y]))}}function c(M){const _=new R;for(let S=0;S<r.length;S+=3)_.x=r[S+0],_.y=r[S+1],_.z=r[S+2],_.normalize().multiplyScalar(M),r[S+0]=_.x,r[S+1]=_.y,r[S+2]=_.z}function h(){const M=new R;for(let _=0;_<r.length;_+=3){M.x=r[_+0],M.y=r[_+1],M.z=r[_+2];const S=g(M)/2/Math.PI+.5,U=p(M)/Math.PI+.5;a.push(S,1-U)}m(),u()}function u(){for(let M=0;M<a.length;M+=6){const _=a[M+0],S=a[M+2],U=a[M+4],E=Math.max(_,S,U),T=Math.min(_,S,U);E>.9&&T<.1&&(_<.2&&(a[M+0]+=1),S<.2&&(a[M+2]+=1),U<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,_){const S=M*3;_.x=t[S+0],_.y=t[S+1],_.z=t[S+2]}function m(){const M=new R,_=new R,S=new R,U=new R,E=new at,T=new at,D=new at;for(let Z=0,y=0;Z<r.length;Z+=9,y+=6){M.set(r[Z+0],r[Z+1],r[Z+2]),_.set(r[Z+3],r[Z+4],r[Z+5]),S.set(r[Z+6],r[Z+7],r[Z+8]),E.set(a[y+0],a[y+1]),T.set(a[y+2],a[y+3]),D.set(a[y+4],a[y+5]),U.copy(M).add(_).add(S).divideScalar(3);const w=g(U);x(E,y+0,M,w),x(T,y+2,_,w),x(D,y+4,S,w)}}function x(M,_,S,U){U<0&&M.x===1&&(a[_]=M.x-1),S.x===0&&S.z===0&&(a[_]=U/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zr(t.vertices,t.indices,t.radius,t.details)}}class sh extends Zr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new sh(t.radius,t.detail)}}const vl=new R,yl=new R,rh=new R,Ml=new Ss;class Ox extends Ue{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const i=Math.pow(10,4),r=Math.cos(Nr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let m=0;m<l;m+=3){a?(c[0]=a.getX(m),c[1]=a.getX(m+1),c[2]=a.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:x,b:g,c:p}=Ml;if(x.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Ml.getNormal(rh),u[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){const _=(M+1)%3,S=u[M],U=u[_],E=Ml[h[M]],T=Ml[h[_]],D=`${S}_${U}`,Z=`${U}_${S}`;Z in f&&f[Z]?(rh.dot(f[Z].normal)<=r&&(d.push(E.x,E.y,E.z),d.push(T.x,T.y,T.z)),f[Z]=null):D in f||(f[D]={index0:c[M],index1:c[_],normal:rh.clone()})}}for(const m in f)if(f[m]){const{index0:x,index1:g}=f[m];vl.fromBufferAttribute(o,x),yl.fromBufferAttribute(o,g),d.push(vl.x,vl.y,vl.z),d.push(yl.x,yl.y,yl.z)}this.setAttribute("position",new $t(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Kr extends xo{constructor(t){super(t),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new xo().fromJSON(i))}return this}}const Bx={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=df(s,0,i,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,f,d;if(n&&(r=Gx(s,t,r,e)),s.length>80*e){o=c=s[0],l=h=s[1];for(let m=e;m<i;m+=e)u=s[m],f=s[m+1],u<o&&(o=u),f<l&&(l=f),u>c&&(c=u),f>h&&(h=f);d=Math.max(c-o,h-l),d=d!==0?32767/d:0}return vo(r,a,e,o,l,d,0),a}};function df(s,t,e,n,i){let r,a;if(i===t_(s,t,e,n)>0)for(r=t;r<e;r+=n)a=gf(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=gf(r,s[r],s[r+1],a);return a&&Sl(a,a.next)&&(Mo(a),a=a.next),a}function Jr(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Sl(e,e.next)||Gn(e.prev,e,e.next)===0)){if(Mo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function vo(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Zx(s,n,i,r);let o=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?kx(s,n,i,r):zx(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Mo(s),s=c.next,o=c.next;continue}if(s=c,s===o){a?a===1?(s=Vx(Jr(s),t,e),vo(s,t,e,n,i,r,2)):a===2&&Hx(s,t,e,n,i,r):vo(Jr(s),t,e,n,i,r,1);break}}}function zx(s){const t=s.prev,e=s,n=s.next;if(Gn(t,e,n)>=0)return!1;const i=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=i<r?i<a?i:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,f=i>r?i>a?i:a:r>a?r:a,d=o>l?o>c?o:c:l>c?l:c;let m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Va(i,o,r,l,a,c,m.x,m.y)&&Gn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function kx(s,t,e,n){const i=s.prev,r=s,a=s.next;if(Gn(i,r,a)>=0)return!1;const o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,d=o<l?o<c?o:c:l<c?l:c,m=h<u?h<f?h:f:u<f?u:f,x=o>l?o>c?o:c:l>c?l:c,g=h>u?h>f?h:f:u>f?u:f,p=ah(d,m,t,e,n),M=ah(x,g,t,e,n);let _=s.prevZ,S=s.nextZ;for(;_&&_.z>=p&&S&&S.z<=M;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&Va(o,h,l,u,c,f,_.x,_.y)&&Gn(_.prev,_,_.next)>=0||(_=_.prevZ,S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==i&&S!==a&&Va(o,h,l,u,c,f,S.x,S.y)&&Gn(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==i&&_!==a&&Va(o,h,l,u,c,f,_.x,_.y)&&Gn(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;S&&S.z<=M;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==i&&S!==a&&Va(o,h,l,u,c,f,S.x,S.y)&&Gn(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Vx(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Sl(i,r)&&pf(i,n,n.next,r)&&yo(i,r)&&yo(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Mo(n),Mo(n.next),n=s=r),n=n.next}while(n!==s);return Jr(n)}function Hx(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Qx(a,o)){let l=mf(a,o);a=Jr(a,a.next),l=Jr(l,l.next),vo(a,t,e,n,i,r,0),vo(l,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Gx(s,t,e,n){const i=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:s.length,c=df(s,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Jx(c));for(i.sort(Wx),r=0;r<i.length;r++)e=Xx(i[r],e);return e}function Wx(s,t){return s.x-t.x}function Xx(s,t){const e=qx(s,t);if(!e)return t;const n=mf(e,s);return Jr(n,n.next),Jr(e,e.next)}function qx(s,t){let e=t,n=-1/0,i;const r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const f=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,u;e=i;do r>=e.x&&e.x>=l&&r!==e.x&&Va(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),yo(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Yx(i,e)))&&(i=e,h=u)),e=e.next;while(e!==o);return i}function Yx(s,t){return Gn(s.prev,s,t.prev)<0&&Gn(t.next,s,s.next)<0}function Zx(s,t,e,n){let i=s;do i.z===0&&(i.z=ah(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Kx(i)}function Kx(s){let t,e,n,i,r,a,o,l,c=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,c*=2}while(a>1);return s}function ah(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Jx(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Va(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Qx(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!jx(s,t)&&(yo(s,t)&&yo(t,s)&&$x(s,t)&&(Gn(s.prev,s,t.prev)||Gn(s,t.prev,t))||Sl(s,t)&&Gn(s.prev,s,s.next)>0&&Gn(t.prev,t,t.next)>0)}function Gn(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Sl(s,t){return s.x===t.x&&s.y===t.y}function pf(s,t,e,n){const i=wl(Gn(s,t,e)),r=wl(Gn(s,t,n)),a=wl(Gn(e,n,s)),o=wl(Gn(e,n,t));return!!(i!==r&&a!==o||i===0&&bl(s,e,t)||r===0&&bl(s,n,t)||a===0&&bl(e,s,n)||o===0&&bl(e,t,n))}function bl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function wl(s){return s>0?1:s<0?-1:0}function jx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&pf(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function yo(s,t){return Gn(s.prev,s,s.next)<0?Gn(s,t,s.next)>=0&&Gn(s,s.prev,t)>=0:Gn(s,t,s.prev)<0||Gn(s,s.next,t)<0}function $x(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function mf(s,t){const e=new oh(s.i,s.x,s.y),n=new oh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gf(s,t,e,n){const i=new oh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Mo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function oh(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function t_(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}class dr{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return dr.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];xf(t),_f(n,t);let a=t.length;e.forEach(xf);for(let l=0;l<e.length;l++)i.push(a),a+=e[l].length,_f(n,e[l]);const o=Bx.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function xf(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function _f(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Al extends Ue{constructor(t=new Kr([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new $t(i,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:e_;let _,S=!1,U,E,T,D;p&&(_=p.getSpacedPoints(h),S=!0,f=!1,U=p.computeFrenetFrames(h,!1),E=new R,T=new R,D=new R),f||(g=0,d=0,m=0,x=0);const Z=o.extractPoints(c);let y=Z.shape;const w=Z.holes;if(!dr.isClockWise(y)){y=y.reverse();for(let lt=0,P=w.length;lt<P;lt++){const wt=w[lt];dr.isClockWise(wt)&&(w[lt]=wt.reverse())}}const X=dr.triangulateShape(y,w),K=y;for(let lt=0,P=w.length;lt<P;lt++){const wt=w[lt];y=y.concat(wt)}function ut(lt,P,wt){return P||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(P,wt)}const W=y.length,mt=X.length;function et(lt,P,wt){let bt,pt,Et;const oe=lt.x-P.x,zt=lt.y-P.y,C=wt.x-lt.x,b=wt.y-lt.y,H=oe*oe+zt*zt,st=oe*b-zt*C;if(Math.abs(st)>Number.EPSILON){const ct=Math.sqrt(H),rt=Math.sqrt(C*C+b*b),ne=P.x-zt/ct,Rt=P.y+oe/ct,Wt=wt.x-b/rt,Ze=wt.y+C/rt,xt=((Wt-ne)*b-(Ze-Rt)*C)/(oe*b-zt*C);bt=ne+oe*xt-lt.x,pt=Rt+zt*xt-lt.y;const Xt=bt*bt+pt*pt;if(Xt<=2)return new at(bt,pt);Et=Math.sqrt(Xt/2)}else{let ct=!1;oe>Number.EPSILON?C>Number.EPSILON&&(ct=!0):oe<-Number.EPSILON?C<-Number.EPSILON&&(ct=!0):Math.sign(zt)===Math.sign(b)&&(ct=!0),ct?(bt=-zt,pt=oe,Et=Math.sqrt(H)):(bt=oe,pt=zt,Et=Math.sqrt(H/2))}return new at(bt/Et,pt/Et)}const Ut=[];for(let lt=0,P=K.length,wt=P-1,bt=lt+1;lt<P;lt++,wt++,bt++)wt===P&&(wt=0),bt===P&&(bt=0),Ut[lt]=et(K[lt],K[wt],K[bt]);const Ot=[];let Bt,Xe=Ut.concat();for(let lt=0,P=w.length;lt<P;lt++){const wt=w[lt];Bt=[];for(let bt=0,pt=wt.length,Et=pt-1,oe=bt+1;bt<pt;bt++,Et++,oe++)Et===pt&&(Et=0),oe===pt&&(oe=0),Bt[bt]=et(wt[bt],wt[Et],wt[oe]);Ot.push(Bt),Xe=Xe.concat(Bt)}for(let lt=0;lt<g;lt++){const P=lt/g,wt=d*Math.cos(P*Math.PI/2),bt=m*Math.sin(P*Math.PI/2)+x;for(let pt=0,Et=K.length;pt<Et;pt++){const oe=ut(K[pt],Ut[pt],bt);Pt(oe.x,oe.y,-wt)}for(let pt=0,Et=w.length;pt<Et;pt++){const oe=w[pt];Bt=Ot[pt];for(let zt=0,C=oe.length;zt<C;zt++){const b=ut(oe[zt],Bt[zt],bt);Pt(b.x,b.y,-wt)}}}const sn=m+x;for(let lt=0;lt<W;lt++){const P=f?ut(y[lt],Xe[lt],sn):y[lt];S?(T.copy(U.normals[0]).multiplyScalar(P.x),E.copy(U.binormals[0]).multiplyScalar(P.y),D.copy(_[0]).add(T).add(E),Pt(D.x,D.y,D.z)):Pt(P.x,P.y,0)}for(let lt=1;lt<=h;lt++)for(let P=0;P<W;P++){const wt=f?ut(y[P],Xe[P],sn):y[P];S?(T.copy(U.normals[lt]).multiplyScalar(wt.x),E.copy(U.binormals[lt]).multiplyScalar(wt.y),D.copy(_[lt]).add(T).add(E),Pt(D.x,D.y,D.z)):Pt(wt.x,wt.y,u/h*lt)}for(let lt=g-1;lt>=0;lt--){const P=lt/g,wt=d*Math.cos(P*Math.PI/2),bt=m*Math.sin(P*Math.PI/2)+x;for(let pt=0,Et=K.length;pt<Et;pt++){const oe=ut(K[pt],Ut[pt],bt);Pt(oe.x,oe.y,u+wt)}for(let pt=0,Et=w.length;pt<Et;pt++){const oe=w[pt];Bt=Ot[pt];for(let zt=0,C=oe.length;zt<C;zt++){const b=ut(oe[zt],Bt[zt],bt);S?Pt(b.x,b.y+_[h-1].y,_[h-1].x+wt):Pt(b.x,b.y,u+wt)}}}it(),gt();function it(){const lt=i.length/3;if(f){let P=0,wt=W*P;for(let bt=0;bt<mt;bt++){const pt=X[bt];me(pt[2]+wt,pt[1]+wt,pt[0]+wt)}P=h+g*2,wt=W*P;for(let bt=0;bt<mt;bt++){const pt=X[bt];me(pt[0]+wt,pt[1]+wt,pt[2]+wt)}}else{for(let P=0;P<mt;P++){const wt=X[P];me(wt[2],wt[1],wt[0])}for(let P=0;P<mt;P++){const wt=X[P];me(wt[0]+W*h,wt[1]+W*h,wt[2]+W*h)}}n.addGroup(lt,i.length/3-lt,0)}function gt(){const lt=i.length/3;let P=0;Jt(K,P),P+=K.length;for(let wt=0,bt=w.length;wt<bt;wt++){const pt=w[wt];Jt(pt,P),P+=pt.length}n.addGroup(lt,i.length/3-lt,1)}function Jt(lt,P){let wt=lt.length;for(;--wt>=0;){const bt=wt;let pt=wt-1;pt<0&&(pt=lt.length-1);for(let Et=0,oe=h+g*2;Et<oe;Et++){const zt=W*Et,C=W*(Et+1),b=P+bt+zt,H=P+pt+zt,st=P+pt+C,ct=P+bt+C;de(b,H,st,ct)}}}function Pt(lt,P,wt){l.push(lt),l.push(P),l.push(wt)}function me(lt,P,wt){Te(lt),Te(P),Te(wt);const bt=i.length/3,pt=M.generateTopUV(n,i,bt-3,bt-2,bt-1);Ve(pt[0]),Ve(pt[1]),Ve(pt[2])}function de(lt,P,wt,bt){Te(lt),Te(P),Te(bt),Te(P),Te(wt),Te(bt);const pt=i.length/3,Et=M.generateSideWallUV(n,i,pt-6,pt-3,pt-2,pt-1);Ve(Et[0]),Ve(Et[1]),Ve(Et[3]),Ve(Et[1]),Ve(Et[2]),Ve(Et[3])}function Te(lt){i.push(l[lt*3+0]),i.push(l[lt*3+1]),i.push(l[lt*3+2])}function Ve(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return n_(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new gl[i.type]().fromJSON(i)),new Al(n,t.options)}}const e_={generateTopUV:function(s,t,e,n,i){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new at(r,a),new at(o,l),new at(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],d=t[i*3+1],m=t[i*3+2],x=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new at(a,1-l),new at(c,1-u),new at(f,1-m),new at(x,1-p)]:[new at(o,1-l),new at(h,1-u),new at(d,1-m),new at(g,1-p)]}};function n_(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class lh extends Zr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new lh(t.radius,t.detail)}}class El extends Zr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new El(t.radius,t.detail)}}class ch extends Ue{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let u=t;const f=(e-t)/i,d=new R,m=new at;for(let x=0;x<=i;x++){for(let g=0;g<=n;g++){const p=r+g/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<i;x++){const g=x*(n+1);for(let p=0;p<n;p++){const M=p+g,_=M,S=M+n+1,U=M+n+2,E=M+1;o.push(_,S,E),o.push(S,U,E)}}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ch(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Tl extends Ue{constructor(t=new Kr([new at(0,.5),new at(-.5,-.5),new at(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new $t(i,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(a,2));function c(h){const u=i.length/3,f=h.extractPoints(e);let d=f.shape;const m=f.holes;dr.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){const M=m[g];dr.isClockWise(M)===!0&&(m[g]=M.reverse())}const x=dr.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){const M=m[g];d=d.concat(M)}for(let g=0,p=d.length;g<p;g++){const M=d[g];i.push(M.x,M.y,0),r.push(0,0,1),a.push(M.x,M.y)}for(let g=0,p=x.length;g<p;g++){const M=x[g],_=M[0]+u,S=M[1]+u,U=M[2]+u;n.push(_,S,U),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return i_(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const a=e[t.shapes[i]];n.push(a)}return new Tl(n,t.curveSegments)}}function i_(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class So extends Ue{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new R,f=new R,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){const M=[],_=p/n;let S=0;p===0&&a===0?S=.5/e:p===n&&l===Math.PI&&(S=-.5/e);for(let U=0;U<=e;U++){const E=U/e;u.x=-t*Math.cos(i+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(i+E*r)*Math.sin(a+_*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(E+S,1-_),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const _=h[p][M+1],S=h[p][M],U=h[p+1][M],E=h[p+1][M+1];(p!==0||a>0)&&d.push(_,S,E),(p!==n-1||l<Math.PI)&&d.push(S,U,E)}this.setIndex(d),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new So(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class hh extends Zr{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hh(t.radius,t.detail)}}class Cl extends Ue{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const a=[],o=[],l=[],c=[],h=new R,u=new R,f=new R;for(let d=0;d<=n;d++)for(let m=0;m<=i;m++){const x=m/i*r,g=d/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(x),u.y=(t+e*Math.cos(g))*Math.sin(x),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(m/i),c.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=i;m++){const x=(i+1)*d+m-1,g=(i+1)*(d-1)+m-1,p=(i+1)*(d-1)+m,M=(i+1)*d+m;a.push(x,g,M),a.push(g,p,M)}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cl(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class uh extends Ue{constructor(t=1,e=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);const o=[],l=[],c=[],h=[],u=new R,f=new R,d=new R,m=new R,x=new R,g=new R,p=new R;for(let _=0;_<=n;++_){const S=_/n*r*Math.PI*2;M(S,r,a,t,d),M(S+.01,r,a,t,m),g.subVectors(m,d),p.addVectors(m,d),x.crossVectors(g,p),p.crossVectors(x,g),x.normalize(),p.normalize();for(let U=0;U<=i;++U){const E=U/i*Math.PI*2,T=-e*Math.cos(E),D=e*Math.sin(E);u.x=d.x+(T*p.x+D*x.x),u.y=d.y+(T*p.y+D*x.y),u.z=d.z+(T*p.z+D*x.z),l.push(u.x,u.y,u.z),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(_/n),h.push(U/i)}}for(let _=1;_<=n;_++)for(let S=1;S<=i;S++){const U=(i+1)*(_-1)+(S-1),E=(i+1)*_+(S-1),T=(i+1)*_+S,D=(i+1)*(_-1)+S;o.push(U,E,D),o.push(E,T,D)}this.setIndex(o),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2));function M(_,S,U,E,T){const D=Math.cos(_),Z=Math.sin(_),y=U/S*_,w=Math.cos(y);T.x=E*(2+w)*.5*D,T.y=E*(2+w)*Z*.5,T.z=E*Math.sin(y)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new uh(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}}class Rl extends Ue{constructor(t=new ff(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new R,l=new R,c=new at;let h=new R;const u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function x(){for(let _=0;_<e;_++)g(_);g(r===!1?e:0),M(),p()}function g(_){h=t.getPointAt(_/e,h);const S=a.normals[_],U=a.binormals[_];for(let E=0;E<=i;E++){const T=E/i*Math.PI*2,D=Math.sin(T),Z=-Math.cos(T);l.x=Z*S.x+D*U.x,l.y=Z*S.y+D*U.y,l.z=Z*S.z+D*U.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=e;_++)for(let S=1;S<=i;S++){const U=(i+1)*(_-1)+(S-1),E=(i+1)*_+(S-1),T=(i+1)*_+S,D=(i+1)*(_-1)+S;m.push(U,E,D),m.push(E,T,D)}}function M(){for(let _=0;_<=e;_++)for(let S=0;S<=i;S++)c.x=_/e,c.y=S/i,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Rl(new gl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class s_ extends Ue{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){const e=[],n=new Set,i=new R,r=new R;if(t.index!==null){const a=t.attributes.position,o=t.index;let l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){const u=l[c],f=u.start,d=u.count;for(let m=f,x=f+d;m<x;m+=3)for(let g=0;g<3;g++){const p=o.getX(m+g),M=o.getX(m+(g+1)%3);i.fromBufferAttribute(a,p),r.fromBufferAttribute(a,M),vf(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}}else{const a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){const h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),vf(i,r,n)===!0&&(e.push(i.x,i.y,i.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new $t(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}function vf(s,t,e){const n=`${s.x},${s.y},${s.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${s.x},${s.y},${s.z}`;return e.has(n)===!0||e.has(i)===!0?!1:(e.add(n),e.add(i),!0)}var yf=Object.freeze({__proto__:null,BoxGeometry:zr,CapsuleGeometry:ih,CircleGeometry:xl,ConeGeometry:_l,CylinderGeometry:ka,DodecahedronGeometry:sh,EdgesGeometry:Ox,ExtrudeGeometry:Al,IcosahedronGeometry:lh,LatheGeometry:_o,OctahedronGeometry:El,PlaneGeometry:Ra,PolyhedronGeometry:Zr,RingGeometry:ch,ShapeGeometry:Tl,SphereGeometry:So,TetrahedronGeometry:hh,TorusGeometry:Cl,TorusKnotGeometry:uh,TubeGeometry:Rl,WireframeGeometry:s_});class r_ extends ji{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Dt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class a_ extends Bs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fh extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mf extends fh{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new at(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Yn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Dt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Dt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Dt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class o_ extends ji{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Dt(16777215),this.specular=new Dt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.combine=yn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class l_ extends ji{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Dt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class c_ extends ji{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class h_ extends ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ms,this.combine=yn,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class u_ extends ji{constructor(t){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Dt(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gs,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={MATCAP:""},this.color.copy(t.color),this.matcap=t.matcap,this.map=t.map,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.flatShading=t.flatShading,this.fog=t.fog,this}}class f_ extends us{constructor(t){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(t)}copy(t){return super.copy(t),this.scale=t.scale,this.dashSize=t.dashSize,this.gapSize=t.gapSize,this}}function Qr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Sf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function bf(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function dh(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=e[r]*t;for(let l=0;l!==t;++l)i[a++]=s[o+l]}return i}function ph(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}function d_(s,t,e,n,i=30){const r=s.clone();r.name=t;const a=[];for(let l=0;l<r.tracks.length;++l){const c=r.tracks[l],h=c.getValueSize(),u=[],f=[];for(let d=0;d<c.times.length;++d){const m=c.times[d]*i;if(!(m<e||m>=n)){u.push(c.times[d]);for(let x=0;x<h;++x)f.push(c.values[d*h+x])}}u.length!==0&&(c.times=Qr(u,c.times.constructor),c.values=Qr(f,c.values.constructor),a.push(c))}r.tracks=a;let o=1/0;for(let l=0;l<r.tracks.length;++l)o>r.tracks[l].times[0]&&(o=r.tracks[l].times[0]);for(let l=0;l<r.tracks.length;++l)r.tracks[l].shift(-1*o);return r.resetDuration(),r}function p_(s,t=0,e=s,n=30){n<=0&&(n=30);const i=e.tracks.length,r=t/n;for(let a=0;a<i;++a){const o=e.tracks[a],l=o.ValueTypeName;if(l==="bool"||l==="string")continue;const c=s.tracks.find(function(p){return p.name===o.name&&p.ValueTypeName===l});if(c===void 0)continue;let h=0;const u=o.getValueSize();o.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(h=u/3);let f=0;const d=c.getValueSize();c.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline&&(f=d/3);const m=o.times.length-1;let x;if(r<=o.times[0]){const p=h,M=u-h;x=o.values.slice(p,M)}else if(r>=o.times[m]){const p=m*u+h,M=p+u-h;x=o.values.slice(p,M)}else{const p=o.createInterpolant(),M=h,_=u-h;p.evaluate(r),x=p.resultBuffer.slice(M,_)}l==="quaternion"&&new ls().fromArray(x).normalize().conjugate().toArray(x);const g=c.times.length;for(let p=0;p<g;++p){const M=p*d+f;if(l==="quaternion")ls.multiplyQuaternionsFlat(c.values,M,x,0,c.values,M);else{const _=d-f*2;for(let S=0;S<_;++S)c.values[M+S]-=x[S]}}}return s.blendMode=Ur,s}const Qv={convertArray:Qr,isTypedArray:Sf,getKeyframeOrder:bf,sortedArray:dh,flattenJSON:ph,subclip:d_,makeClipAdditive:p_};class Pl{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){const o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class m_ extends Pl{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Di,endingEnd:Di}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,a=t+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case er:r=t,o=2*e-n;break;case oa:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case er:a=t,l=2*n-e;break;case oa:a=1,l=n+i[1]-i[0];break;default:a=t-1,l=e}const c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,M=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,S=d*g-d*x;for(let U=0;U!==o;++U)r[U]=p*a[h+U]+M*a[c+U]+_*a[l+U]+S*a[u+U];return r}}class wf extends Pl{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}}class g_ extends Pl{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Zs{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new g_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new m_(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Dr:e=this.InterpolantFactoryMethodDiscrete;break;case $s:e=this.InterpolantFactoryMethodLinear;break;case tr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return $s;case this.InterpolantFactoryMethodSmooth:return tr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(i!==void 0&&Sf(i))for(let o=0,l=i.length;o!==l;++o){const c=i[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===tr,r=t.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(i)l=!0;else{const u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){const x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];const u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Zs.prototype.TimeBufferType=Float32Array,Zs.prototype.ValueBufferType=Float32Array,Zs.prototype.DefaultInterpolation=$s;class Ha extends Zs{constructor(t,e,n){super(t,e,n)}}Ha.prototype.ValueTypeName="bool",Ha.prototype.ValueBufferType=Array,Ha.prototype.DefaultInterpolation=Dr,Ha.prototype.InterpolantFactoryMethodLinear=void 0,Ha.prototype.InterpolantFactoryMethodSmooth=void 0;class Af extends Zs{}Af.prototype.ValueTypeName="color";class Il extends Zs{}Il.prototype.ValueTypeName="number";class x_ extends Pl{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(i-e);let c=t*o;for(let h=c+o;c!==h;c+=4)ls.slerpFlat(r,0,a,c-o,a,c,l);return r}}class Ll extends Zs{InterpolantFactoryMethodLinear(t){return new x_(this.times,this.values,this.getValueSize(),t)}}Ll.prototype.ValueTypeName="quaternion",Ll.prototype.InterpolantFactoryMethodSmooth=void 0;class Ga extends Zs{constructor(t,e,n){super(t,e,n)}}Ga.prototype.ValueTypeName="string",Ga.prototype.ValueBufferType=Array,Ga.prototype.DefaultInterpolation=Dr,Ga.prototype.InterpolantFactoryMethodLinear=void 0,Ga.prototype.InterpolantFactoryMethodSmooth=void 0;class Dl extends Zs{}Dl.prototype.ValueTypeName="vector";class Ul{constructor(t="",e=-1,n=[],i=zi){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=vs(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(v_(n[a]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(Zs.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=bf(l);l=dh(l,1,h),c=dh(c,1,h),!i&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Il(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let f=i[u];f||(i[u]=f=[]),f.push(c)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,f,d,m,x){if(d.length!==0){const g=[],p=[];ph(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},i=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const f=c[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(const x in d){const g=[],p=[];for(let M=0;M!==f[m].morphTargets.length;++M){const _=f[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}i.push(new Il(".morphTargetInfluence["+x+"]",g,p))}l=d.length*a}else{const d=".bones["+e[u].name+"]";n(Dl,d+".position",f,"pos",i),n(Ll,d+".quaternion",f,"rot",i),n(Dl,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,l,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function __(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Il;case"vector":case"vector2":case"vector3":case"vector4":return Dl;case"color":return Af;case"quaternion":return Ll;case"bool":case"boolean":return Ha;case"string":return Ga}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function v_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=__(s.type);if(s.times===void 0){const e=[],n=[];ph(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Ar={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Ef{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}}const y_=new Ef;class ws{constructor(t){this.manager=t!==void 0?t:y_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ws.DEFAULT_MATERIAL_NAME="__DEFAULT";const pr={};class M_ extends Error{constructor(t,e){super(t),this.response=e}}class Er extends ws{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Ar.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(pr[t]!==void 0){pr[t].push({onLoad:e,onProgress:n,onError:i});return}pr[t]=[],pr[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=pr[t],u=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let x=0;const g=new ReadableStream({start(p){M();function M(){u.read().then(({done:_,value:S})=>{if(_)p.close();else{x+=S.byteLength;const U=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let E=0,T=h.length;E<T;E++){const D=h[E];D.onProgress&&D.onProgress(U)}p.enqueue(S),M()}},_=>{p.error(_)})}}});return new Response(g)}else throw new M_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o===void 0)return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return c.arrayBuffer().then(m=>d.decode(m))}}}).then(c=>{Ar.add(t,c);const h=pr[t];delete pr[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onLoad&&d.onLoad(c)}}).catch(c=>{const h=pr[t];if(h===void 0)throw this.manager.itemError(t),c;delete pr[t];for(let u=0,f=h.length;u<f;u++){const d=h[u];d.onError&&d.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class jv extends ws{constructor(t){super(t)}load(t,e,n,i){const r=this,a=new Er(this.manager);a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){const e=[];for(let n=0;n<t.length;n++){const i=Ul.parse(t[n]);e.push(i)}return e}}class $v extends ws{constructor(t){super(t)}load(t,e,n,i){const r=this,a=[],o=new Jc,l=new Er(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(r.withCredentials);let c=0;function h(u){l.load(t[u],function(f){const d=r.parse(f,!0);a[u]={width:d.width,height:d.height,format:d.format,mipmaps:d.mipmaps},c+=1,c===6&&(d.mipmapCount===1&&(o.minFilter=ve),o.image=a,o.format=d.format,o.needsUpdate=!0,e&&e(o))},n,i)}if(Array.isArray(t))for(let u=0,f=t.length;u<f;++u)h(u);else l.load(t,function(u){const f=r.parse(u,!0);if(f.isCubemap){const d=f.mipmaps.length/f.mipmapCount;for(let m=0;m<d;m++){a[m]={mipmaps:[]};for(let x=0;x<f.mipmapCount;x++)a[m].mipmaps.push(f.mipmaps[m*f.mipmapCount+x]),a[m].format=f.format,a[m].width=f.width,a[m].height=f.height}o.image=a}else o.image.width=f.width,o.image.height=f.height,o.mipmaps=f.mipmaps;f.mipmapCount===1&&(o.minFilter=ve),o.format=f.format,o.needsUpdate=!0,e&&e(o)},n,i);return o}}class Nl extends ws{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ar.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Ja("img");function l(){h(),Ar.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){h(),i&&i(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class t1 extends ws{constructor(t){super(t)}load(t,e,n,i){const r=new qo;r.colorSpace=Ki;const a=new Nl(this.manager);a.setCrossOrigin(this.crossOrigin),a.setPath(this.path);let o=0;function l(c){a.load(t[c],function(h){r.images[c]=h,o++,o===6&&(r.needsUpdate=!0,e&&e(r))},void 0,i)}for(let c=0;c<t.length;++c)l(c);return r}}class e1 extends ws{constructor(t){super(t)}load(t,e,n,i){const r=this,a=new ur,o=new Er(this.manager);return o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(t,function(l){let c;try{c=r.parse(l)}catch(h){if(i!==void 0)i(h);else{console.error(h);return}}c.image!==void 0?a.image=c.image:c.data!==void 0&&(a.image.width=c.width,a.image.height=c.height,a.image.data=c.data),a.wrapS=c.wrapS!==void 0?c.wrapS:un,a.wrapT=c.wrapT!==void 0?c.wrapT:un,a.magFilter=c.magFilter!==void 0?c.magFilter:ve,a.minFilter=c.minFilter!==void 0?c.minFilter:ve,a.anisotropy=c.anisotropy!==void 0?c.anisotropy:1,c.colorSpace!==void 0&&(a.colorSpace=c.colorSpace),c.flipY!==void 0&&(a.flipY=c.flipY),c.format!==void 0&&(a.format=c.format),c.type!==void 0&&(a.type=c.type),c.mipmaps!==void 0&&(a.mipmaps=c.mipmaps,a.minFilter=ln),c.mipmapCount===1&&(a.minFilter=ve),c.generateMipmaps!==void 0&&(a.generateMipmaps=c.generateMipmaps),a.needsUpdate=!0,e&&e(a,c)},n,i),a}}class S_ extends ws{constructor(t){super(t)}load(t,e,n,i){const r=new ni,a=new Nl(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class jr extends $e{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Dt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Tf extends jr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Dt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const mh=new fe,Cf=new R,Rf=new R;class gh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zo,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cf),Rf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rf),e.updateMatrixWorld(),mh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(mh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class b_ extends gh{constructor(){super(new Ui(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=fa*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class w_ extends jr{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new b_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Pf=new fe,bo=new R,xh=new R;class A_ extends gh{constructor(){super(new Ui(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),bo.setFromMatrixPosition(t.matrixWorld),n.position.copy(bo),xh.copy(n.position),xh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(xh),n.updateMatrixWorld(),i.makeTranslation(-bo.x,-bo.y,-bo.z),Pf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pf)}}class If extends jr{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new A_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class E_ extends gh{constructor(){super(new Ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Lf extends jr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($e.DEFAULT_UP),this.updateMatrix(),this.target=new $e,this.shadow=new E_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class T_ extends jr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class C_ extends jr{constructor(t,e,n=10,i=10){super(t,e),this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=n,this.height=i}get power(){return this.intensity*this.width*this.height*Math.PI}set power(t){this.intensity=t/(this.width*this.height*Math.PI)}copy(t){return super.copy(t),this.width=t.width,this.height=t.height,this}toJSON(t){const e=super.toJSON(t);return e.object.width=this.width,e.object.height=this.height,e}}class R_{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let t=0;t<9;t++)this.coefficients.push(new R)}set(t){for(let e=0;e<9;e++)this.coefficients[e].copy(t[e]);return this}zero(){for(let t=0;t<9;t++)this.coefficients[t].set(0,0,0);return this}getAt(t,e){const n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.282095),e.addScaledVector(a[1],.488603*i),e.addScaledVector(a[2],.488603*r),e.addScaledVector(a[3],.488603*n),e.addScaledVector(a[4],1.092548*(n*i)),e.addScaledVector(a[5],1.092548*(i*r)),e.addScaledVector(a[6],.315392*(3*r*r-1)),e.addScaledVector(a[7],1.092548*(n*r)),e.addScaledVector(a[8],.546274*(n*n-i*i)),e}getIrradianceAt(t,e){const n=t.x,i=t.y,r=t.z,a=this.coefficients;return e.copy(a[0]).multiplyScalar(.886227),e.addScaledVector(a[1],1.023328*i),e.addScaledVector(a[2],1.023328*r),e.addScaledVector(a[3],1.023328*n),e.addScaledVector(a[4],.858086*n*i),e.addScaledVector(a[5],.858086*i*r),e.addScaledVector(a[6],.743125*r*r-.247708),e.addScaledVector(a[7],.858086*n*r),e.addScaledVector(a[8],.429043*(n*n-i*i)),e}add(t){for(let e=0;e<9;e++)this.coefficients[e].add(t.coefficients[e]);return this}addScaledSH(t,e){for(let n=0;n<9;n++)this.coefficients[n].addScaledVector(t.coefficients[n],e);return this}scale(t){for(let e=0;e<9;e++)this.coefficients[e].multiplyScalar(t);return this}lerp(t,e){for(let n=0;n<9;n++)this.coefficients[n].lerp(t.coefficients[n],e);return this}equals(t){for(let e=0;e<9;e++)if(!this.coefficients[e].equals(t.coefficients[e]))return!1;return!0}copy(t){return this.set(t.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(t,e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].fromArray(t,e+i*3);return this}toArray(t=[],e=0){const n=this.coefficients;for(let i=0;i<9;i++)n[i].toArray(t,e+i*3);return t}static getBasisAt(t,e){const n=t.x,i=t.y,r=t.z;e[0]=.282095,e[1]=.488603*i,e[2]=.488603*r,e[3]=.488603*n,e[4]=1.092548*n*i,e[5]=1.092548*i*r,e[6]=.315392*(3*r*r-1),e[7]=1.092548*n*r,e[8]=.546274*(n*n-i*i)}}class P_ extends jr{constructor(t=new R_,e=1){super(void 0,e),this.isLightProbe=!0,this.sh=t}copy(t){return super.copy(t),this.sh.copy(t.sh),this}fromJSON(t){return this.intensity=t.intensity,this.sh.fromArray(t.sh),this}toJSON(t){const e=super.toJSON(t);return e.object.sh=this.sh.toArray(),e}}class _h extends ws{constructor(t){super(t),this.textures={}}load(t,e,n,i){const r=this,a=new Er(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){const e=this.textures;function n(r){return e[r]===void 0&&console.warn("THREE.MaterialLoader: Undefined texture",r),e[r]}const i=this.createMaterialFromType(t.type);if(t.uuid!==void 0&&(i.uuid=t.uuid),t.name!==void 0&&(i.name=t.name),t.color!==void 0&&i.color!==void 0&&i.color.setHex(t.color),t.roughness!==void 0&&(i.roughness=t.roughness),t.metalness!==void 0&&(i.metalness=t.metalness),t.sheen!==void 0&&(i.sheen=t.sheen),t.sheenColor!==void 0&&(i.sheenColor=new Dt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(i.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&i.emissive!==void 0&&i.emissive.setHex(t.emissive),t.specular!==void 0&&i.specular!==void 0&&i.specular.setHex(t.specular),t.specularIntensity!==void 0&&(i.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&i.specularColor!==void 0&&i.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(i.shininess=t.shininess),t.clearcoat!==void 0&&(i.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=t.clearcoatRoughness),t.dispersion!==void 0&&(i.dispersion=t.dispersion),t.iridescence!==void 0&&(i.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(i.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=t.iridescenceThicknessRange),t.transmission!==void 0&&(i.transmission=t.transmission),t.thickness!==void 0&&(i.thickness=t.thickness),t.attenuationDistance!==void 0&&(i.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&i.attenuationColor!==void 0&&i.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(i.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(i.fog=t.fog),t.flatShading!==void 0&&(i.flatShading=t.flatShading),t.blending!==void 0&&(i.blending=t.blending),t.combine!==void 0&&(i.combine=t.combine),t.side!==void 0&&(i.side=t.side),t.shadowSide!==void 0&&(i.shadowSide=t.shadowSide),t.opacity!==void 0&&(i.opacity=t.opacity),t.transparent!==void 0&&(i.transparent=t.transparent),t.alphaTest!==void 0&&(i.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(i.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(i.depthFunc=t.depthFunc),t.depthTest!==void 0&&(i.depthTest=t.depthTest),t.depthWrite!==void 0&&(i.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(i.colorWrite=t.colorWrite),t.blendSrc!==void 0&&(i.blendSrc=t.blendSrc),t.blendDst!==void 0&&(i.blendDst=t.blendDst),t.blendEquation!==void 0&&(i.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(i.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(i.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(i.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&i.blendColor!==void 0&&i.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(i.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(i.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(i.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(i.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(i.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(i.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(i.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(i.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(i.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(i.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(i.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(i.rotation=t.rotation),t.linewidth!==void 0&&(i.linewidth=t.linewidth),t.dashSize!==void 0&&(i.dashSize=t.dashSize),t.gapSize!==void 0&&(i.gapSize=t.gapSize),t.scale!==void 0&&(i.scale=t.scale),t.polygonOffset!==void 0&&(i.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(i.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(i.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(i.dithering=t.dithering),t.alphaToCoverage!==void 0&&(i.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(i.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(i.forceSinglePass=t.forceSinglePass),t.visible!==void 0&&(i.visible=t.visible),t.toneMapped!==void 0&&(i.toneMapped=t.toneMapped),t.userData!==void 0&&(i.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?i.vertexColors=t.vertexColors>0:i.vertexColors=t.vertexColors),t.uniforms!==void 0)for(const r in t.uniforms){const a=t.uniforms[r];switch(i.uniforms[r]={},a.type){case"t":i.uniforms[r].value=n(a.value);break;case"c":i.uniforms[r].value=new Dt().setHex(a.value);break;case"v2":i.uniforms[r].value=new at().fromArray(a.value);break;case"v3":i.uniforms[r].value=new R().fromArray(a.value);break;case"v4":i.uniforms[r].value=new je().fromArray(a.value);break;case"m3":i.uniforms[r].value=new Le().fromArray(a.value);break;case"m4":i.uniforms[r].value=new fe().fromArray(a.value);break;default:i.uniforms[r].value=a.value}}if(t.defines!==void 0&&(i.defines=t.defines),t.vertexShader!==void 0&&(i.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(i.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(i.glslVersion=t.glslVersion),t.extensions!==void 0)for(const r in t.extensions)i.extensions[r]=t.extensions[r];if(t.lights!==void 0&&(i.lights=t.lights),t.clipping!==void 0&&(i.clipping=t.clipping),t.size!==void 0&&(i.size=t.size),t.sizeAttenuation!==void 0&&(i.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(i.map=n(t.map)),t.matcap!==void 0&&(i.matcap=n(t.matcap)),t.alphaMap!==void 0&&(i.alphaMap=n(t.alphaMap)),t.bumpMap!==void 0&&(i.bumpMap=n(t.bumpMap)),t.bumpScale!==void 0&&(i.bumpScale=t.bumpScale),t.normalMap!==void 0&&(i.normalMap=n(t.normalMap)),t.normalMapType!==void 0&&(i.normalMapType=t.normalMapType),t.normalScale!==void 0){let r=t.normalScale;Array.isArray(r)===!1&&(r=[r,r]),i.normalScale=new at().fromArray(r)}return t.displacementMap!==void 0&&(i.displacementMap=n(t.displacementMap)),t.displacementScale!==void 0&&(i.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(i.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(i.roughnessMap=n(t.roughnessMap)),t.metalnessMap!==void 0&&(i.metalnessMap=n(t.metalnessMap)),t.emissiveMap!==void 0&&(i.emissiveMap=n(t.emissiveMap)),t.emissiveIntensity!==void 0&&(i.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(i.specularMap=n(t.specularMap)),t.specularIntensityMap!==void 0&&(i.specularIntensityMap=n(t.specularIntensityMap)),t.specularColorMap!==void 0&&(i.specularColorMap=n(t.specularColorMap)),t.envMap!==void 0&&(i.envMap=n(t.envMap)),t.envMapRotation!==void 0&&i.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(i.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(i.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(i.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(i.lightMap=n(t.lightMap)),t.lightMapIntensity!==void 0&&(i.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(i.aoMap=n(t.aoMap)),t.aoMapIntensity!==void 0&&(i.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(i.gradientMap=n(t.gradientMap)),t.clearcoatMap!==void 0&&(i.clearcoatMap=n(t.clearcoatMap)),t.clearcoatRoughnessMap!==void 0&&(i.clearcoatRoughnessMap=n(t.clearcoatRoughnessMap)),t.clearcoatNormalMap!==void 0&&(i.clearcoatNormalMap=n(t.clearcoatNormalMap)),t.clearcoatNormalScale!==void 0&&(i.clearcoatNormalScale=new at().fromArray(t.clearcoatNormalScale)),t.iridescenceMap!==void 0&&(i.iridescenceMap=n(t.iridescenceMap)),t.iridescenceThicknessMap!==void 0&&(i.iridescenceThicknessMap=n(t.iridescenceThicknessMap)),t.transmissionMap!==void 0&&(i.transmissionMap=n(t.transmissionMap)),t.thicknessMap!==void 0&&(i.thicknessMap=n(t.thicknessMap)),t.anisotropyMap!==void 0&&(i.anisotropyMap=n(t.anisotropyMap)),t.sheenColorMap!==void 0&&(i.sheenColorMap=n(t.sheenColorMap)),t.sheenRoughnessMap!==void 0&&(i.sheenRoughnessMap=n(t.sheenRoughnessMap)),i}setTextures(t){return this.textures=t,this}createMaterialFromType(t){return _h.createMaterialFromType(t)}static createMaterialFromType(t){const e={ShadowMaterial:r_,SpriteMaterial:zc,RawShaderMaterial:a_,ShaderMaterial:Bs,PointsMaterial:Zc,MeshPhysicalMaterial:Mf,MeshStandardMaterial:fh,MeshPhongMaterial:o_,MeshToonMaterial:l_,MeshNormalMaterial:c_,MeshLambertMaterial:h_,MeshDepthMaterial:Du,MeshDistanceMaterial:Uu,MeshBasicMaterial:Sr,MeshMatcapMaterial:u_,LineDashedMaterial:f_,LineBasicMaterial:us,Material:ji};return new e[t]}}class Df{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class I_ extends Ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class L_ extends ws{constructor(t){super(t)}load(t,e,n,i){const r=this,a=new Er(r.manager);a.setPath(r.path),a.setRequestHeader(r.requestHeader),a.setWithCredentials(r.withCredentials),a.load(t,function(o){try{e(r.parse(JSON.parse(o)))}catch(l){i?i(l):console.error(l),r.manager.itemError(t)}},n,i)}parse(t){const e={},n={};function i(d,m){if(e[m]!==void 0)return e[m];const g=d.interleavedBuffers[m],p=r(d,g.buffer),M=da(g.type,p),_=new Bc(M,g.stride);return _.uuid=g.uuid,e[m]=_,_}function r(d,m){if(n[m]!==void 0)return n[m];const g=d.arrayBuffers[m],p=new Uint32Array(g).buffer;return n[m]=p,p}const a=t.isInstancedBufferGeometry?new I_:new Ue,o=t.data.index;if(o!==void 0){const d=da(o.type,o.array);a.setIndex(new wn(d,1))}const l=t.data.attributes;for(const d in l){const m=l[d];let x;if(m.isInterleavedBufferAttribute){const g=i(t.data,m.data);x=new Ua(g,m.itemSize,m.offset,m.normalized)}else{const g=da(m.type,m.array),p=m.isInstancedBufferAttribute?lo:wn;x=new p(g,m.itemSize,m.normalized)}m.name!==void 0&&(x.name=m.name),m.usage!==void 0&&x.setUsage(m.usage),a.setAttribute(d,x)}const c=t.data.morphAttributes;if(c)for(const d in c){const m=c[d],x=[];for(let g=0,p=m.length;g<p;g++){const M=m[g];let _;if(M.isInterleavedBufferAttribute){const S=i(t.data,M.data);_=new Ua(S,M.itemSize,M.offset,M.normalized)}else{const S=da(M.type,M.array);_=new wn(S,M.itemSize,M.normalized)}M.name!==void 0&&(_.name=M.name),x.push(_)}a.morphAttributes[d]=x}t.data.morphTargetsRelative&&(a.morphTargetsRelative=!0);const u=t.data.groups||t.data.drawcalls||t.data.offsets;if(u!==void 0)for(let d=0,m=u.length;d!==m;++d){const x=u[d];a.addGroup(x.start,x.count,x.materialIndex)}const f=t.data.boundingSphere;if(f!==void 0){const d=new R;f.center!==void 0&&d.fromArray(f.center),a.boundingSphere=new Qi(d,f.radius)}return t.name&&(a.name=t.name),t.userData&&(a.userData=t.userData),a}}class n1 extends ws{constructor(t){super(t)}load(t,e,n,i){const r=this,a=this.path===""?Df.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||a;const o=new Er(this.manager);o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(t,function(l){let c=null;try{c=JSON.parse(l)}catch(u){i!==void 0&&i(u),console.error("THREE:ObjectLoader: Can't parse "+t+".",u.message);return}const h=c.metadata;if(h===void 0||h.type===void 0||h.type.toLowerCase()==="geometry"){i!==void 0&&i(new Error("THREE.ObjectLoader: Can't load "+t)),console.error("THREE.ObjectLoader: Can't load "+t);return}r.parse(c,e)},n,i)}async loadAsync(t,e){const n=this,i=this.path===""?Df.extractUrlBase(t):this.path;this.resourcePath=this.resourcePath||i;const r=new Er(this.manager);r.setPath(this.path),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials);const a=await r.loadAsync(t,e),o=JSON.parse(a),l=o.metadata;if(l===void 0||l.type===void 0||l.type.toLowerCase()==="geometry")throw new Error("THREE.ObjectLoader: Can't load "+t);return await n.parseAsync(o)}parse(t,e){const n=this.parseAnimations(t.animations),i=this.parseShapes(t.shapes),r=this.parseGeometries(t.geometries,i),a=this.parseImages(t.images,function(){e!==void 0&&e(c)}),o=this.parseTextures(t.textures,a),l=this.parseMaterials(t.materials,o),c=this.parseObject(t.object,r,l,o,n),h=this.parseSkeletons(t.skeletons,c);if(this.bindSkeletons(c,h),this.bindLightTargets(c),e!==void 0){let u=!1;for(const f in a)if(a[f].data instanceof HTMLImageElement){u=!0;break}u===!1&&e(c)}return c}async parseAsync(t){const e=this.parseAnimations(t.animations),n=this.parseShapes(t.shapes),i=this.parseGeometries(t.geometries,n),r=await this.parseImagesAsync(t.images),a=this.parseTextures(t.textures,r),o=this.parseMaterials(t.materials,a),l=this.parseObject(t.object,i,o,a,e),c=this.parseSkeletons(t.skeletons,l);return this.bindSkeletons(l,c),this.bindLightTargets(l),l}parseShapes(t){const e={};if(t!==void 0)for(let n=0,i=t.length;n<i;n++){const r=new Kr().fromJSON(t[n]);e[r.uuid]=r}return e}parseSkeletons(t,e){const n={},i={};if(e.traverse(function(r){r.isBone&&(i[r.uuid]=r)}),t!==void 0)for(let r=0,a=t.length;r<a;r++){const o=new Gc().fromJSON(t[r],i);n[o.uuid]=o}return n}parseGeometries(t,e){const n={};if(t!==void 0){const i=new L_;for(let r=0,a=t.length;r<a;r++){let o;const l=t[r];switch(l.type){case"BufferGeometry":case"InstancedBufferGeometry":o=i.parse(l);break;default:l.type in yf?o=yf[l.type].fromJSON(l,e):console.warn(`THREE.ObjectLoader: Unsupported geometry type "${l.type}"`)}o.uuid=l.uuid,l.name!==void 0&&(o.name=l.name),l.userData!==void 0&&(o.userData=l.userData),n[l.uuid]=o}}return n}parseMaterials(t,e){const n={},i={};if(t!==void 0){const r=new _h;r.setTextures(e);for(let a=0,o=t.length;a<o;a++){const l=t[a];n[l.uuid]===void 0&&(n[l.uuid]=r.parse(l)),i[l.uuid]=n[l.uuid]}}return i}parseAnimations(t){const e={};if(t!==void 0)for(let n=0;n<t.length;n++){const i=t[n],r=Ul.parse(i);e[r.uuid]=r}return e}parseImages(t,e){const n=this,i={};let r;function a(l){return n.manager.itemStart(l),r.load(l,function(){n.manager.itemEnd(l)},void 0,function(){n.manager.itemError(l),n.manager.itemEnd(l)})}function o(l){if(typeof l=="string"){const c=l,h=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(c)?c:n.resourcePath+c;return a(h)}else return l.data?{data:da(l.type,l.data),width:l.width,height:l.height}:null}if(t!==void 0&&t.length>0){const l=new Ef(e);r=new Nl(l),r.setCrossOrigin(this.crossOrigin);for(let c=0,h=t.length;c<h;c++){const u=t[c],f=u.url;if(Array.isArray(f)){const d=[];for(let m=0,x=f.length;m<x;m++){const g=f[m],p=o(g);p!==null&&(p instanceof HTMLImageElement?d.push(p):d.push(new ur(p.data,p.width,p.height)))}i[u.uuid]=new ga(d)}else{const d=o(u.url);i[u.uuid]=new ga(d)}}}return i}async parseImagesAsync(t){const e=this,n={};let i;async function r(a){if(typeof a=="string"){const o=a,l=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(o)?o:e.resourcePath+o;return await i.loadAsync(l)}else return a.data?{data:da(a.type,a.data),width:a.width,height:a.height}:null}if(t!==void 0&&t.length>0){i=new Nl(this.manager),i.setCrossOrigin(this.crossOrigin);for(let a=0,o=t.length;a<o;a++){const l=t[a],c=l.url;if(Array.isArray(c)){const h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u],m=await r(d);m!==null&&(m instanceof HTMLImageElement?h.push(m):h.push(new ur(m.data,m.width,m.height)))}n[l.uuid]=new ga(h)}else{const h=await r(l.url);n[l.uuid]=new ga(h)}}}return n}parseTextures(t,e){function n(r,a){return typeof r=="number"?r:(console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",r),a[r])}const i={};if(t!==void 0)for(let r=0,a=t.length;r<a;r++){const o=t[r];o.image===void 0&&console.warn('THREE.ObjectLoader: No "image" specified for',o.uuid),e[o.image]===void 0&&console.warn("THREE.ObjectLoader: Undefined image",o.image);const l=e[o.image],c=l.data;let h;Array.isArray(c)?(h=new qo,c.length===6&&(h.needsUpdate=!0)):(c&&c.data?h=new ur:h=new ni,c&&(h.needsUpdate=!0)),h.source=l,h.uuid=o.uuid,o.name!==void 0&&(h.name=o.name),o.mapping!==void 0&&(h.mapping=n(o.mapping,D_)),o.channel!==void 0&&(h.channel=o.channel),o.offset!==void 0&&h.offset.fromArray(o.offset),o.repeat!==void 0&&h.repeat.fromArray(o.repeat),o.center!==void 0&&h.center.fromArray(o.center),o.rotation!==void 0&&(h.rotation=o.rotation),o.wrap!==void 0&&(h.wrapS=n(o.wrap[0],Uf),h.wrapT=n(o.wrap[1],Uf)),o.format!==void 0&&(h.format=o.format),o.internalFormat!==void 0&&(h.internalFormat=o.internalFormat),o.type!==void 0&&(h.type=o.type),o.colorSpace!==void 0&&(h.colorSpace=o.colorSpace),o.minFilter!==void 0&&(h.minFilter=n(o.minFilter,Nf)),o.magFilter!==void 0&&(h.magFilter=n(o.magFilter,Nf)),o.anisotropy!==void 0&&(h.anisotropy=o.anisotropy),o.flipY!==void 0&&(h.flipY=o.flipY),o.generateMipmaps!==void 0&&(h.generateMipmaps=o.generateMipmaps),o.premultiplyAlpha!==void 0&&(h.premultiplyAlpha=o.premultiplyAlpha),o.unpackAlignment!==void 0&&(h.unpackAlignment=o.unpackAlignment),o.compareFunction!==void 0&&(h.compareFunction=o.compareFunction),o.userData!==void 0&&(h.userData=o.userData),i[o.uuid]=h}return i}parseObject(t,e,n,i,r){let a;function o(f){return e[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined geometry",f),e[f]}function l(f){if(f!==void 0){if(Array.isArray(f)){const d=[];for(let m=0,x=f.length;m<x;m++){const g=f[m];n[g]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",g),d.push(n[g])}return d}return n[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined material",f),n[f]}}function c(f){return i[f]===void 0&&console.warn("THREE.ObjectLoader: Undefined texture",f),i[f]}let h,u;switch(t.type){case"Scene":a=new Nu,t.background!==void 0&&(Number.isInteger(t.background)?a.background=new Dt(t.background):a.background=c(t.background)),t.environment!==void 0&&(a.environment=c(t.environment)),t.fog!==void 0&&(t.fog.type==="Fog"?a.fog=new Oc(t.fog.color,t.fog.near,t.fog.far):t.fog.type==="FogExp2"&&(a.fog=new tl(t.fog.color,t.fog.density)),t.fog.name!==""&&(a.fog.name=t.fog.name)),t.backgroundBlurriness!==void 0&&(a.backgroundBlurriness=t.backgroundBlurriness),t.backgroundIntensity!==void 0&&(a.backgroundIntensity=t.backgroundIntensity),t.backgroundRotation!==void 0&&a.backgroundRotation.fromArray(t.backgroundRotation),t.environmentIntensity!==void 0&&(a.environmentIntensity=t.environmentIntensity),t.environmentRotation!==void 0&&a.environmentRotation.fromArray(t.environmentRotation);break;case"PerspectiveCamera":a=new Ui(t.fov,t.aspect,t.near,t.far),t.focus!==void 0&&(a.focus=t.focus),t.zoom!==void 0&&(a.zoom=t.zoom),t.filmGauge!==void 0&&(a.filmGauge=t.filmGauge),t.filmOffset!==void 0&&(a.filmOffset=t.filmOffset),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"OrthographicCamera":a=new Ec(t.left,t.right,t.top,t.bottom,t.near,t.far),t.zoom!==void 0&&(a.zoom=t.zoom),t.view!==void 0&&(a.view=Object.assign({},t.view));break;case"AmbientLight":a=new T_(t.color,t.intensity);break;case"DirectionalLight":a=new Lf(t.color,t.intensity),a.target=t.target||"";break;case"PointLight":a=new If(t.color,t.intensity,t.distance,t.decay);break;case"RectAreaLight":a=new C_(t.color,t.intensity,t.width,t.height);break;case"SpotLight":a=new w_(t.color,t.intensity,t.distance,t.angle,t.penumbra,t.decay),a.target=t.target||"";break;case"HemisphereLight":a=new Tf(t.color,t.groundColor,t.intensity);break;case"LightProbe":a=new P_().fromJSON(t);break;case"SkinnedMesh":h=o(t.geometry),u=l(t.material),a=new fx(h,u),t.bindMode!==void 0&&(a.bindMode=t.bindMode),t.bindMatrix!==void 0&&a.bindMatrix.fromArray(t.bindMatrix),t.skeleton!==void 0&&(a.skeleton=t.skeleton);break;case"Mesh":h=o(t.geometry),u=l(t.material),a=new pi(h,u);break;case"InstancedMesh":h=o(t.geometry),u=l(t.material);const f=t.count,d=t.instanceMatrix,m=t.instanceColor;a=new Ju(h,u,f),a.instanceMatrix=new lo(new Float32Array(d.array),16),m!==void 0&&(a.instanceColor=new lo(new Float32Array(m.array),m.itemSize));break;case"BatchedMesh":h=o(t.geometry),u=l(t.material),a=new Sx(t.maxInstanceCount,t.maxVertexCount,t.maxIndexCount,u),a.geometry=h,a.perObjectFrustumCulled=t.perObjectFrustumCulled,a.sortObjects=t.sortObjects,a._drawRanges=t.drawRanges,a._reservedRanges=t.reservedRanges,a._visibility=t.visibility,a._active=t.active,a._bounds=t.bounds.map(x=>{const g=new cs;g.min.fromArray(x.boxMin),g.max.fromArray(x.boxMax);const p=new Qi;return p.radius=x.sphereRadius,p.center.fromArray(x.sphereCenter),{boxInitialized:x.boxInitialized,box:g,sphereInitialized:x.sphereInitialized,sphere:p}}),a._maxInstanceCount=t.maxInstanceCount,a._maxVertexCount=t.maxVertexCount,a._maxIndexCount=t.maxIndexCount,a._geometryInitialized=t.geometryInitialized,a._geometryCount=t.geometryCount,a._matricesTexture=c(t.matricesTexture.uuid),t.colorsTexture!==void 0&&(a._colorsTexture=c(t.colorsTexture.uuid));break;case"LOD":a=new hx;break;case"Line":a=new Yr(o(t.geometry),l(t.material));break;case"LineLoop":a=new bx(o(t.geometry),l(t.material));break;case"LineSegments":a=new fr(o(t.geometry),l(t.material));break;case"PointCloud":case"Points":a=new rf(o(t.geometry),l(t.material));break;case"Sprite":a=new zu(l(t.material));break;case"Group":a=new Da;break;case"Bone":a=new qu;break;default:a=new $e}if(a.uuid=t.uuid,t.name!==void 0&&(a.name=t.name),t.matrix!==void 0?(a.matrix.fromArray(t.matrix),t.matrixAutoUpdate!==void 0&&(a.matrixAutoUpdate=t.matrixAutoUpdate),a.matrixAutoUpdate&&a.matrix.decompose(a.position,a.quaternion,a.scale)):(t.position!==void 0&&a.position.fromArray(t.position),t.rotation!==void 0&&a.rotation.fromArray(t.rotation),t.quaternion!==void 0&&a.quaternion.fromArray(t.quaternion),t.scale!==void 0&&a.scale.fromArray(t.scale)),t.up!==void 0&&a.up.fromArray(t.up),t.castShadow!==void 0&&(a.castShadow=t.castShadow),t.receiveShadow!==void 0&&(a.receiveShadow=t.receiveShadow),t.shadow&&(t.shadow.intensity!==void 0&&(a.shadow.intensity=t.shadow.intensity),t.shadow.bias!==void 0&&(a.shadow.bias=t.shadow.bias),t.shadow.normalBias!==void 0&&(a.shadow.normalBias=t.shadow.normalBias),t.shadow.radius!==void 0&&(a.shadow.radius=t.shadow.radius),t.shadow.mapSize!==void 0&&a.shadow.mapSize.fromArray(t.shadow.mapSize),t.shadow.camera!==void 0&&(a.shadow.camera=this.parseObject(t.shadow.camera))),t.visible!==void 0&&(a.visible=t.visible),t.frustumCulled!==void 0&&(a.frustumCulled=t.frustumCulled),t.renderOrder!==void 0&&(a.renderOrder=t.renderOrder),t.userData!==void 0&&(a.userData=t.userData),t.layers!==void 0&&(a.layers.mask=t.layers),t.children!==void 0){const f=t.children;for(let d=0;d<f.length;d++)a.add(this.parseObject(f[d],e,n,i,r))}if(t.animations!==void 0){const f=t.animations;for(let d=0;d<f.length;d++){const m=f[d];a.animations.push(r[m])}}if(t.type==="LOD"){t.autoUpdate!==void 0&&(a.autoUpdate=t.autoUpdate);const f=t.levels;for(let d=0;d<f.length;d++){const m=f[d],x=a.getObjectByProperty("uuid",m.object);x!==void 0&&a.addLevel(x,m.distance,m.hysteresis)}}return a}bindSkeletons(t,e){Object.keys(e).length!==0&&t.traverse(function(n){if(n.isSkinnedMesh===!0&&n.skeleton!==void 0){const i=e[n.skeleton];i===void 0?console.warn("THREE.ObjectLoader: No skeleton found with UUID:",n.skeleton):n.bind(i,n.bindMatrix)}})}bindLightTargets(t){t.traverse(function(e){if(e.isDirectionalLight||e.isSpotLight){const n=e.target,i=t.getObjectByProperty("uuid",n);i!==void 0?e.target=i:e.target=new $e}})}}const D_={UVMapping:He,CubeReflectionMapping:Oe,CubeRefractionMapping:We,EquirectangularReflectionMapping:xi,EquirectangularRefractionMapping:an,CubeUVReflectionMapping:jn},Uf={RepeatWrapping:kn,ClampToEdgeWrapping:un,MirroredRepeatWrapping:$n},Nf={NearestFilter:on,NearestMipmapNearestFilter:qn,NearestMipmapLinearFilter:Ln,LinearFilter:ve,LinearMipmapNearestFilter:ti,LinearMipmapLinearFilter:ln};class i1 extends ws{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ar.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(c=>{e&&e(c),r.manager.itemEnd(t)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ar.add(t,c),e&&e(c),r.manager.itemEnd(t),c}).catch(function(c){i&&i(c),Ar.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Ar.add(t,l),r.manager.itemStart(t)}}let Fl;class Ff{static getContext(){return Fl===void 0&&(Fl=new(window.AudioContext||window.webkitAudioContext)),Fl}static setContext(t){Fl=t}}class s1 extends ws{constructor(t){super(t)}load(t,e,n,i){const r=this,a=new Er(this.manager);a.setResponseType("arraybuffer"),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(t,function(l){try{const c=l.slice(0);Ff.getContext().decodeAudioData(c,function(u){e(u)}).catch(o)}catch(c){o(c)}},n,i);function o(l){i?i(l):console.error(l),r.manager.itemError(t)}}}const Of=new fe,Bf=new fe,$r=new fe;class r1{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=.064,this.cameraL=new Ui,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new Ui,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(t){const e=this._cache;if(e.focus!==t.focus||e.fov!==t.fov||e.aspect!==t.aspect*this.aspect||e.near!==t.near||e.far!==t.far||e.zoom!==t.zoom||e.eyeSep!==this.eyeSep){e.focus=t.focus,e.fov=t.fov,e.aspect=t.aspect*this.aspect,e.near=t.near,e.far=t.far,e.zoom=t.zoom,e.eyeSep=this.eyeSep,$r.copy(t.projectionMatrix);const i=e.eyeSep/2,r=i*e.near/e.focus,a=e.near*Math.tan(Nr*e.fov*.5)/e.zoom;let o,l;Bf.elements[12]=-i,Of.elements[12]=i,o=-a*e.aspect+r,l=a*e.aspect+r,$r.elements[0]=2*e.near/(l-o),$r.elements[8]=(l+o)/(l-o),this.cameraL.projectionMatrix.copy($r),o=-a*e.aspect-r,l=a*e.aspect-r,$r.elements[0]=2*e.near/(l-o),$r.elements[8]=(l+o)/(l-o),this.cameraR.projectionMatrix.copy($r)}this.cameraL.matrixWorld.copy(t.matrixWorld).multiply(Bf),this.cameraR.matrixWorld.copy(t.matrixWorld).multiply(Of)}}class U_{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=zf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function zf(){return performance.now()}const ta=new R,kf=new ls,N_=new R,ea=new R;class a1 extends $e{constructor(){super(),this.type="AudioListener",this.context=Ff.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new U_}getInput(){return this.gain}removeFilter(){return this.filter!==null&&(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null),this}getFilter(){return this.filter}setFilter(t){return this.filter!==null?(this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination)):this.gain.disconnect(this.context.destination),this.filter=t,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}updateMatrixWorld(t){super.updateMatrixWorld(t);const e=this.context.listener,n=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(ta,kf,N_),ea.set(0,0,-1).applyQuaternion(kf),e.positionX){const i=this.context.currentTime+this.timeDelta;e.positionX.linearRampToValueAtTime(ta.x,i),e.positionY.linearRampToValueAtTime(ta.y,i),e.positionZ.linearRampToValueAtTime(ta.z,i),e.forwardX.linearRampToValueAtTime(ea.x,i),e.forwardY.linearRampToValueAtTime(ea.y,i),e.forwardZ.linearRampToValueAtTime(ea.z,i),e.upX.linearRampToValueAtTime(n.x,i),e.upY.linearRampToValueAtTime(n.y,i),e.upZ.linearRampToValueAtTime(n.z,i)}else e.setPosition(ta.x,ta.y,ta.z),e.setOrientation(ea.x,ea.y,ea.z,n.x,n.y,n.z)}}class F_ extends $e{constructor(t){super(),this.type="Audio",this.listener=t,this.context=t.context,this.gain=this.context.createGain(),this.gain.connect(t.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(t){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=t,this.connect(),this}setMediaElementSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(t),this.connect(),this}setMediaStreamSource(t){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(t),this.connect(),this}setBuffer(t){return this.buffer=t,this.sourceType="buffer",this.autoplay&&this.play(),this}play(t=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+t;const e=this.context.createBufferSource();return e.buffer=this.buffer,e.loop=this.loop,e.loopStart=this.loopStart,e.loopEnd=this.loopEnd,e.onended=this.onEnded.bind(this),e.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=e,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.isPlaying===!0&&(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0&&(this._progress=this._progress%(this.duration||this.buffer.duration)),this.source.stop(),this.source.onended=null,this.isPlaying=!1),this}stop(t=0){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this._progress=0,this.source!==null&&(this.source.stop(this.context.currentTime+t),this.source.onended=null),this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].connect(this.filters[t]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected!==!1){if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let t=1,e=this.filters.length;t<e;t++)this.filters[t-1].disconnect(this.filters[t]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}}getFilters(){return this.filters}setFilters(t){return t||(t=[]),this._connected===!0?(this.disconnect(),this.filters=t.slice(),this.connect()):this.filters=t.slice(),this}setDetune(t){return this.detune=t,this.isPlaying===!0&&this.source.detune!==void 0&&this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,.01),this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(t){return this.setFilters(t?[t]:[])}setPlaybackRate(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.playbackRate=t,this.isPlaying===!0&&this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,.01),this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){return this.hasPlaybackControl===!1?(console.warn("THREE.Audio: this Audio has no playback control."),!1):this.loop}setLoop(t){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}return this.loop=t,this.isPlaying===!0&&(this.source.loop=this.loop),this}setLoopStart(t){return this.loopStart=t,this}setLoopEnd(t){return this.loopEnd=t,this}getVolume(){return this.gain.gain.value}setVolume(t){return this.gain.gain.setTargetAtTime(t,this.context.currentTime,.01),this}}const na=new R,Vf=new ls,O_=new R,ia=new R;class o1 extends F_{constructor(t){super(t),this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(t){return this.panner.refDistance=t,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(t){return this.panner.rolloffFactor=t,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(t){return this.panner.distanceModel=t,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(t){return this.panner.maxDistance=t,this}setDirectionalCone(t,e,n){return this.panner.coneInnerAngle=t,this.panner.coneOuterAngle=e,this.panner.coneOuterGain=n,this}updateMatrixWorld(t){if(super.updateMatrixWorld(t),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(na,Vf,O_),ia.set(0,0,1).applyQuaternion(Vf);const e=this.panner;if(e.positionX){const n=this.context.currentTime+this.listener.timeDelta;e.positionX.linearRampToValueAtTime(na.x,n),e.positionY.linearRampToValueAtTime(na.y,n),e.positionZ.linearRampToValueAtTime(na.z,n),e.orientationX.linearRampToValueAtTime(ia.x,n),e.orientationY.linearRampToValueAtTime(ia.y,n),e.orientationZ.linearRampToValueAtTime(ia.z,n)}else e.setPosition(na.x,na.y,na.z),e.setOrientation(ia.x,ia.y,ia.z)}}class l1{constructor(t,e=2048){this.analyser=t.context.createAnalyser(),this.analyser.fftSize=e,this.data=new Uint8Array(this.analyser.frequencyBinCount),t.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let t=0;const e=this.getFrequencyData();for(let n=0;n<e.length;n++)t+=e[n];return t/e.length}}class B_{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;const o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const l=e*this._origIndex;this._mixBufferRegion(n,i,l,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(n[l]!==n[l+e]){o.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){ls.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const a=this._workIndex*r;ls.multiplyQuaternionsFlat(t,a,t,e,t,n),ls.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){const a=1-i;for(let o=0;o!==r;++o){const l=e+o;t[l]=t[l]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){const o=e+a;t[o]=t[o]+t[n+a]*i}}}const vh="\\[\\]\\.:\\/",z_=new RegExp("["+vh+"]","g"),yh="[^"+vh+"]",k_="[^"+vh.replace("\\.","")+"]",V_=/((?:WC+[\/:])*)/.source.replace("WC",yh),H_=/(WCOD+)?/.source.replace("WCOD",k_),G_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),W_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),X_=new RegExp("^"+V_+H_+G_+W_+"$"),q_=["material","materials","bones","map"];class Y_{constructor(t,e,n){const i=n||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class nn{constructor(t,e,n){this.path=e,this.parsedPath=n||nn.parseTrackName(e),this.node=nn.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new nn.Composite(t,e,n):new nn(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(z_,"")}static parseTrackName(t){const e=X_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);q_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const l=n(o.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=nn.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const a=t[i];if(a===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}nn.Composite=Y_,nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray],nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class c1{constructor(){this.isAnimationObjectGroup=!0,this.uuid=vs(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;const t={};this._indicesByUUID=t;for(let n=0,i=arguments.length;n!==i;++n)t[arguments[n].uuid]=n;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};const e=this;this.stats={objects:{get total(){return e._objects.length},get inUse(){return this.total-e.nCachedObjects_}},get bindingsPerObject(){return e._bindings.length}}}add(){const t=this._objects,e=this._indicesByUUID,n=this._paths,i=this._parsedPaths,r=this._bindings,a=r.length;let o,l=t.length,c=this.nCachedObjects_;for(let h=0,u=arguments.length;h!==u;++h){const f=arguments[h],d=f.uuid;let m=e[d];if(m===void 0){m=l++,e[d]=m,t.push(f);for(let x=0,g=a;x!==g;++x)r[x].push(new nn(f,n[x],i[x]))}else if(m<c){o=t[m];const x=--c,g=t[x];e[g.uuid]=m,t[m]=g,e[d]=x,t[x]=f;for(let p=0,M=a;p!==M;++p){const _=r[p],S=_[x];let U=_[m];_[m]=S,U===void 0&&(U=new nn(f,n[p],i[p])),_[x]=U}}else t[m]!==o&&console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=c}remove(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_;for(let a=0,o=arguments.length;a!==o;++a){const l=arguments[a],c=l.uuid,h=e[c];if(h!==void 0&&h>=r){const u=r++,f=t[u];e[f.uuid]=h,t[h]=f,e[c]=u,t[u]=l;for(let d=0,m=i;d!==m;++d){const x=n[d],g=x[u],p=x[h];x[h]=g,x[u]=p}}}this.nCachedObjects_=r}uncache(){const t=this._objects,e=this._indicesByUUID,n=this._bindings,i=n.length;let r=this.nCachedObjects_,a=t.length;for(let o=0,l=arguments.length;o!==l;++o){const c=arguments[o],h=c.uuid,u=e[h];if(u!==void 0)if(delete e[h],u<r){const f=--r,d=t[f],m=--a,x=t[m];e[d.uuid]=u,t[u]=d,e[x.uuid]=f,t[f]=x,t.pop();for(let g=0,p=i;g!==p;++g){const M=n[g],_=M[f],S=M[m];M[u]=_,M[f]=S,M.pop()}}else{const f=--a,d=t[f];f>0&&(e[d.uuid]=u),t[u]=d,t.pop();for(let m=0,x=i;m!==x;++m){const g=n[m];g[u]=g[f],g.pop()}}}this.nCachedObjects_=r}subscribe_(t,e){const n=this._bindingsIndicesByPath;let i=n[t];const r=this._bindings;if(i!==void 0)return r[i];const a=this._paths,o=this._parsedPaths,l=this._objects,c=l.length,h=this.nCachedObjects_,u=new Array(c);i=r.length,n[t]=i,a.push(t),o.push(e),r.push(u);for(let f=h,d=l.length;f!==d;++f){const m=l[f];u[f]=new nn(m,t,e)}return u}unsubscribe_(t){const e=this._bindingsIndicesByPath,n=e[t];if(n!==void 0){const i=this._paths,r=this._parsedPaths,a=this._bindings,o=a.length-1,l=a[o],c=t[o];e[c]=n,a[n]=l,a.pop(),r[n]=r[o],r.pop(),i[n]=i[o],i.pop()}}}class Z_{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,a=r.length,o=new Array(a),l={endingStart:Di,endingEnd:Di};for(let c=0;c!==a;++c){const h=r[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=rs,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=r,l[1]=r+n,c[0]=t/a,c[1]=e/a,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const l=(t-r)*n;l<0||n===0?e=0:(this._startTime=null,e=n*l)}e*=this._updateTimeScale(t);const a=this._updateTime(e),o=this._updateWeight(t);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Ur:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulateAdditive(o);break;case zi:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(a),c[h].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const a=n===aa;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===Xa){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){const o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);const l=this.repetitions-r;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=er,i.endingEnd=er):(t?i.endingStart=this.zeroSlopeAtStart?er:Di:i.endingStart=oa,e?i.endingEnd=this.zeroSlopeAtEnd?er:Di:i.endingEnd=oa)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,l=a.sampleValues;return o[0]=r,l[0]=e,o[1]=r+t,l[1]=n,this}}const K_=new Float32Array(1);class h1 extends sr{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,l=n.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==r;++u){const f=i[u],d=f.name;let m=h[d];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,l,d));continue}const x=e&&e._propertyBindings[u].binding.parsedPath;m=new B_(nn.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,l,d),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{const o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,a=this._actionsByClip,o=a[r],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=o.actionByRoot,f=(t._localRoot||this._root).uuid;delete u[f],l.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let a=i[e];a===void 0&&(a={},i[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new wf(new Float32Array(2),new Float32Array(2),1,K_),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let a=typeof t=="string"?Ul.findByName(i,t):t;const o=a!==null?a.uuid:t,l=this._actionsByClip[o];let c=null;if(n===void 0&&(a!==null?n=a.blendMode:n=zi),l!==void 0){const u=l.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;c=l.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;const h=new Z_(this,a,e,n);return this._bindAction(h,c),this._addInactiveAction(h,o,r),h}existingAction(t,e){const n=e||this._root,i=n.uuid,r=typeof t=="string"?Ul.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let c=0;c!==n;++c)e[c]._update(i,t,r,a);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const a=r.knownActions;for(let o=0,l=a.length;o!==l;++o){const c=a[o];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}class Hf{constructor(t){this.value=t}clone(){return new Hf(this.value.clone===void 0?this.value:this.value.clone())}}let J_=0;class u1 extends sr{constructor(){super(),this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:J_++}),this.name="",this.usage=ua,this.uniforms=[]}add(t){return this.uniforms.push(t),this}remove(t){const e=this.uniforms.indexOf(t);return e!==-1&&this.uniforms.splice(e,1),this}setName(t){return this.name=t,this}setUsage(t){return this.usage=t,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(t){this.name=t.name,this.usage=t.usage;const e=t.uniforms;this.uniforms.length=0;for(let n=0,i=e.length;n<i;n++){const r=Array.isArray(e[n])?e[n]:[e[n]];for(let a=0;a<r.length;a++)this.uniforms.push(r[a].clone())}return this}clone(){return new this.constructor().copy(this)}}class f1 extends Bc{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){const e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){const e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}}class d1{constructor(t,e,n,i,r){this.isGLBufferAttribute=!0,this.name="",this.buffer=t,this.type=e,this.itemSize=n,this.elementSize=i,this.count=r,this.version=0}set needsUpdate(t){t===!0&&this.version++}setBuffer(t){return this.buffer=t,this}setType(t,e){return this.type=t,this.elementSize=e,this}setItemSize(t){return this.itemSize=t,this}setCount(t){return this.count=t,this}}const Gf=new fe;class p1{constructor(t,e,n=0,i=1/0){this.ray=new to(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new fc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Gf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Gf),this}intersectObject(t,e=!0,n=[]){return Mh(t,this,n,e),n.sort(Wf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Mh(t[i],this,n,e);return n.sort(Wf),n}}function Wf(s,t){return s.distance-t.distance}function Mh(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){const r=s.children;for(let a=0,o=r.length;a<o;a++)Mh(r[a],t,e,!0)}}class m1{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Yn(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class g1{constructor(t=1,e=0,n=0){return this.radius=t,this.theta=e,this.y=n,this}set(t,e,n){return this.radius=t,this.theta=e,this.y=n,this}copy(t){return this.radius=t.radius,this.theta=t.theta,this.y=t.y,this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+n*n),this.theta=Math.atan2(t,n),this.y=e,this}clone(){return new this.constructor().copy(this)}}class Xf{constructor(t,e,n,i){Xf.prototype.isMatrix2=!0,this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){const r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}}const qf=new at;class x1{constructor(t=new at(1/0,1/0),e=new at(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qf.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qf).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Yf=new R,Ol=new R;class _1{constructor(t=new R,e=new R){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Yf.subVectors(t,this.start),Ol.subVectors(this.end,this.start);const n=Ol.dot(Ol);let r=Ol.dot(Yf)/n;return e&&(r=Yn(r,0,1)),r}closestPointToPoint(t,e,n){const i=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}const Zf=new R;class v1 extends $e{constructor(t,e){super(),this.light=t,this.matrixAutoUpdate=!1,this.color=e,this.type="SpotLightHelper";const n=new Ue,i=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let a=0,o=1,l=32;a<l;a++,o++){const c=a/l*Math.PI*2,h=o/l*Math.PI*2;i.push(Math.cos(c),Math.sin(c),1,Math.cos(h),Math.sin(h),1)}n.setAttribute("position",new $t(i,3));const r=new us({fog:!1,toneMapped:!1});this.cone=new fr(n,r),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),this.parent?(this.parent.updateWorldMatrix(!0),this.matrix.copy(this.parent.matrixWorld).invert().multiply(this.light.matrixWorld)):this.matrix.copy(this.light.matrixWorld),this.matrixWorld.copy(this.light.matrixWorld);const t=this.light.distance?this.light.distance:1e3,e=t*Math.tan(this.light.angle);this.cone.scale.set(e,e,t),Zf.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(Zf),this.color!==void 0?this.cone.material.color.set(this.color):this.cone.material.color.copy(this.light.color)}}const Tr=new R,Bl=new fe,Sh=new fe;class y1 extends fr{constructor(t){const e=Kf(t),n=new Ue,i=[],r=[],a=new Dt(0,0,1),o=new Dt(0,1,0);for(let c=0;c<e.length;c++){const h=e[c];h.parent&&h.parent.isBone&&(i.push(0,0,0),i.push(0,0,0),r.push(a.r,a.g,a.b),r.push(o.r,o.g,o.b))}n.setAttribute("position",new $t(i,3)),n.setAttribute("color",new $t(r,3));const l=new us({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(n,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){const e=this.bones,n=this.geometry,i=n.getAttribute("position");Sh.copy(this.root.matrixWorld).invert();for(let r=0,a=0;r<e.length;r++){const o=e[r];o.parent&&o.parent.isBone&&(Bl.multiplyMatrices(Sh,o.matrixWorld),Tr.setFromMatrixPosition(Bl),i.setXYZ(a,Tr.x,Tr.y,Tr.z),Bl.multiplyMatrices(Sh,o.parent.matrixWorld),Tr.setFromMatrixPosition(Bl),i.setXYZ(a+1,Tr.x,Tr.y,Tr.z),a+=2)}n.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}}function Kf(s){const t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push.apply(t,Kf(s.children[e]));return t}class M1 extends pi{constructor(t,e,n){const i=new So(e,4,2),r=new Sr({wireframe:!0,fog:!1,toneMapped:!1});super(i,r),this.light=t,this.color=n,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.color!==void 0?this.material.color.set(this.color):this.material.color.copy(this.light.color)}}const Q_=new R,Jf=new Dt,Qf=new Dt;class S1 extends $e{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="HemisphereLightHelper";const i=new El(e);i.rotateY(Math.PI*.5),this.material=new Sr({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0&&(this.material.vertexColors=!0);const r=i.getAttribute("position"),a=new Float32Array(r.count*3);i.setAttribute("color",new wn(a,3)),this.add(new pi(i,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){const t=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{const e=t.geometry.getAttribute("color");Jf.copy(this.light.color),Qf.copy(this.light.groundColor);for(let n=0,i=e.count;n<i;n++){const r=n<i/2?Jf:Qf;e.setXYZ(n,r.r,r.g,r.b)}e.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),t.lookAt(Q_.setFromMatrixPosition(this.light.matrixWorld).negate())}}class b1 extends fr{constructor(t=10,e=10,n=4473924,i=8947848){n=new Dt(n),i=new Dt(i);const r=e/2,a=t/e,o=t/2,l=[],c=[];for(let f=0,d=0,m=-o;f<=e;f++,m+=a){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);const x=f===r?n:i;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}const h=new Ue;h.setAttribute("position",new $t(l,3)),h.setAttribute("color",new $t(c,3));const u=new us({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class w1 extends fr{constructor(t=10,e=16,n=8,i=64,r=4473924,a=8947848){r=new Dt(r),a=new Dt(a);const o=[],l=[];if(e>1)for(let u=0;u<e;u++){const f=u/e*(Math.PI*2),d=Math.sin(f)*t,m=Math.cos(f)*t;o.push(0,0,0),o.push(d,0,m);const x=u&1?r:a;l.push(x.r,x.g,x.b),l.push(x.r,x.g,x.b)}for(let u=0;u<n;u++){const f=u&1?r:a,d=t-t/n*u;for(let m=0;m<i;m++){let x=m/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d;o.push(g,0,p),l.push(f.r,f.g,f.b),x=(m+1)/i*(Math.PI*2),g=Math.sin(x)*d,p=Math.cos(x)*d,o.push(g,0,p),l.push(f.r,f.g,f.b)}}const c=new Ue;c.setAttribute("position",new $t(o,3)),c.setAttribute("color",new $t(l,3));const h=new us({vertexColors:!0,toneMapped:!1});super(c,h),this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const jf=new R,zl=new R,$f=new R;class A1 extends $e{constructor(t,e,n){super(),this.light=t,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.color=n,this.type="DirectionalLightHelper",e===void 0&&(e=1);let i=new Ue;i.setAttribute("position",new $t([-e,e,0,e,e,0,e,-e,0,-e,-e,0,-e,e,0],3));const r=new us({fog:!1,toneMapped:!1});this.lightPlane=new Yr(i,r),this.add(this.lightPlane),i=new Ue,i.setAttribute("position",new $t([0,0,0,0,0,1],3)),this.targetLine=new Yr(i,r),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),jf.setFromMatrixPosition(this.light.matrixWorld),zl.setFromMatrixPosition(this.light.target.matrixWorld),$f.subVectors(zl,jf),this.lightPlane.lookAt(zl),this.color!==void 0?(this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color)):(this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color)),this.targetLine.lookAt(zl),this.targetLine.scale.z=$f.length()}}const kl=new R,Zn=new wc;class E1 extends fr{constructor(t){const e=new Ue,n=new us({color:16777215,vertexColors:!0,toneMapped:!1}),i=[],r=[],a={};o("n1","n2"),o("n2","n4"),o("n4","n3"),o("n3","n1"),o("f1","f2"),o("f2","f4"),o("f4","f3"),o("f3","f1"),o("n1","f1"),o("n2","f2"),o("n3","f3"),o("n4","f4"),o("p","n1"),o("p","n2"),o("p","n3"),o("p","n4"),o("u1","u2"),o("u2","u3"),o("u3","u1"),o("c","t"),o("p","c"),o("cn1","cn2"),o("cn3","cn4"),o("cf1","cf2"),o("cf3","cf4");function o(m,x){l(m),l(x)}function l(m){i.push(0,0,0),r.push(0,0,0),a[m]===void 0&&(a[m]=[]),a[m].push(i.length/3-1)}e.setAttribute("position",new $t(i,3)),e.setAttribute("color",new $t(r,3)),super(e,n),this.type="CameraHelper",this.camera=t,this.camera.updateProjectionMatrix&&this.camera.updateProjectionMatrix(),this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=a,this.update();const c=new Dt(16755200),h=new Dt(16711680),u=new Dt(43775),f=new Dt(16777215),d=new Dt(3355443);this.setColors(c,h,u,f,d)}setColors(t,e,n,i,r){const o=this.geometry.getAttribute("color");o.setXYZ(0,t.r,t.g,t.b),o.setXYZ(1,t.r,t.g,t.b),o.setXYZ(2,t.r,t.g,t.b),o.setXYZ(3,t.r,t.g,t.b),o.setXYZ(4,t.r,t.g,t.b),o.setXYZ(5,t.r,t.g,t.b),o.setXYZ(6,t.r,t.g,t.b),o.setXYZ(7,t.r,t.g,t.b),o.setXYZ(8,t.r,t.g,t.b),o.setXYZ(9,t.r,t.g,t.b),o.setXYZ(10,t.r,t.g,t.b),o.setXYZ(11,t.r,t.g,t.b),o.setXYZ(12,t.r,t.g,t.b),o.setXYZ(13,t.r,t.g,t.b),o.setXYZ(14,t.r,t.g,t.b),o.setXYZ(15,t.r,t.g,t.b),o.setXYZ(16,t.r,t.g,t.b),o.setXYZ(17,t.r,t.g,t.b),o.setXYZ(18,t.r,t.g,t.b),o.setXYZ(19,t.r,t.g,t.b),o.setXYZ(20,t.r,t.g,t.b),o.setXYZ(21,t.r,t.g,t.b),o.setXYZ(22,t.r,t.g,t.b),o.setXYZ(23,t.r,t.g,t.b),o.setXYZ(24,e.r,e.g,e.b),o.setXYZ(25,e.r,e.g,e.b),o.setXYZ(26,e.r,e.g,e.b),o.setXYZ(27,e.r,e.g,e.b),o.setXYZ(28,e.r,e.g,e.b),o.setXYZ(29,e.r,e.g,e.b),o.setXYZ(30,e.r,e.g,e.b),o.setXYZ(31,e.r,e.g,e.b),o.setXYZ(32,n.r,n.g,n.b),o.setXYZ(33,n.r,n.g,n.b),o.setXYZ(34,n.r,n.g,n.b),o.setXYZ(35,n.r,n.g,n.b),o.setXYZ(36,n.r,n.g,n.b),o.setXYZ(37,n.r,n.g,n.b),o.setXYZ(38,i.r,i.g,i.b),o.setXYZ(39,i.r,i.g,i.b),o.setXYZ(40,r.r,r.g,r.b),o.setXYZ(41,r.r,r.g,r.b),o.setXYZ(42,r.r,r.g,r.b),o.setXYZ(43,r.r,r.g,r.b),o.setXYZ(44,r.r,r.g,r.b),o.setXYZ(45,r.r,r.g,r.b),o.setXYZ(46,r.r,r.g,r.b),o.setXYZ(47,r.r,r.g,r.b),o.setXYZ(48,r.r,r.g,r.b),o.setXYZ(49,r.r,r.g,r.b),o.needsUpdate=!0}update(){const t=this.geometry,e=this.pointMap,n=1,i=1;Zn.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),ii("c",e,t,Zn,0,0,-1),ii("t",e,t,Zn,0,0,1),ii("n1",e,t,Zn,-n,-i,-1),ii("n2",e,t,Zn,n,-i,-1),ii("n3",e,t,Zn,-n,i,-1),ii("n4",e,t,Zn,n,i,-1),ii("f1",e,t,Zn,-n,-i,1),ii("f2",e,t,Zn,n,-i,1),ii("f3",e,t,Zn,-n,i,1),ii("f4",e,t,Zn,n,i,1),ii("u1",e,t,Zn,n*.7,i*1.1,-1),ii("u2",e,t,Zn,-n*.7,i*1.1,-1),ii("u3",e,t,Zn,0,i*2,-1),ii("cf1",e,t,Zn,-n,0,1),ii("cf2",e,t,Zn,n,0,1),ii("cf3",e,t,Zn,0,-i,1),ii("cf4",e,t,Zn,0,i,1),ii("cn1",e,t,Zn,-n,0,-1),ii("cn2",e,t,Zn,n,0,-1),ii("cn3",e,t,Zn,0,-i,-1),ii("cn4",e,t,Zn,0,i,-1),t.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function ii(s,t,e,n,i,r,a){kl.set(i,r,a).unproject(n);const o=t[s];if(o!==void 0){const l=e.getAttribute("position");for(let c=0,h=o.length;c<h;c++)l.setXYZ(o[c],kl.x,kl.y,kl.z)}}const Vl=new cs;class T1 extends fr{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=new Float32Array(24),r=new Ue;r.setIndex(new wn(n,1)),r.setAttribute("position",new wn(i,3)),super(r,new us({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(t){if(t!==void 0&&console.warn("THREE.BoxHelper: .update() has no longer arguments."),this.object!==void 0&&Vl.setFromObject(this.object),Vl.isEmpty())return;const e=Vl.min,n=Vl.max,i=this.geometry.attributes.position,r=i.array;r[0]=n.x,r[1]=n.y,r[2]=n.z,r[3]=e.x,r[4]=n.y,r[5]=n.z,r[6]=e.x,r[7]=e.y,r[8]=n.z,r[9]=n.x,r[10]=e.y,r[11]=n.z,r[12]=n.x,r[13]=n.y,r[14]=e.z,r[15]=e.x,r[16]=n.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=n.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class C1 extends fr{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),i=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],r=new Ue;r.setIndex(new wn(n,1)),r.setAttribute("position",new $t(i,3)),super(r,new us({color:e,toneMapped:!1})),this.box=t,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(t){const e=this.box;e.isEmpty()||(e.getCenter(this.position),e.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(t))}dispose(){this.geometry.dispose(),this.material.dispose()}}class R1 extends Yr{constructor(t,e=1,n=16776960){const i=n,r=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],a=new Ue;a.setAttribute("position",new $t(r,3)),a.computeBoundingSphere(),super(a,new us({color:i,toneMapped:!1})),this.type="PlaneHelper",this.plane=t,this.size=e;const o=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],l=new Ue;l.setAttribute("position",new $t(o,3)),l.computeBoundingSphere(),this.add(new pi(l,new Sr({color:i,opacity:.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(t){this.position.set(0,0,0),this.scale.set(.5*this.size,.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}const td=new R;let Hl,bh;class P1 extends $e{constructor(t=new R(0,0,1),e=new R(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Hl===void 0&&(Hl=new Ue,Hl.setAttribute("position",new $t([0,0,0,0,1,0],3)),bh=new ka(0,.5,1,5,1),bh.translate(0,-.5,0)),this.position.copy(e),this.line=new Yr(Hl,new us({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new pi(bh,new Sr({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(t),this.setLength(n,r,a)}setDirection(t){if(t.y>.99999)this.quaternion.set(0,0,0,1);else if(t.y<-.99999)this.quaternion.set(1,0,0,0);else{td.set(t.z,0,-t.x).normalize();const e=Math.acos(t.y);this.quaternion.setFromAxisAngle(td,e)}}setLength(t,e=t*.2,n=e*.2){this.line.scale.set(1,Math.max(1e-4,t-e),1),this.line.updateMatrix(),this.cone.scale.set(n,e,n),this.cone.position.y=t,this.cone.updateMatrix()}setColor(t){this.line.material.color.set(t),this.cone.material.color.set(t)}copy(t){return super.copy(t,!1),this.line.copy(t.line),this.cone.copy(t.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class I1 extends fr{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],n=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],i=new Ue;i.setAttribute("position",new $t(e,3)),i.setAttribute("color",new $t(n,3));const r=new us({vertexColors:!0,toneMapped:!1});super(i,r),this.type="AxesHelper"}setColors(t,e,n){const i=new Dt,r=this.geometry.attributes.color.array;return i.set(t),i.toArray(r,0),i.toArray(r,3),i.set(e),i.toArray(r,6),i.toArray(r,9),i.set(n),i.toArray(r,12),i.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class L1{constructor(){this.type="ShapePath",this.color=new Dt,this.subPaths=[],this.currentPath=null}moveTo(t,e){return this.currentPath=new xo,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,i){return this.currentPath.quadraticCurveTo(t,e,n,i),this}bezierCurveTo(t,e,n,i,r,a){return this.currentPath.bezierCurveTo(t,e,n,i,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(t){function e(p){const M=[];for(let _=0,S=p.length;_<S;_++){const U=p[_],E=new Kr;E.curves=U.curves,M.push(E)}return M}function n(p,M){const _=M.length;let S=!1;for(let U=_-1,E=0;E<_;U=E++){let T=M[U],D=M[E],Z=D.x-T.x,y=D.y-T.y;if(Math.abs(y)>Number.EPSILON){if(y<0&&(T=M[E],Z=-Z,D=M[U],y=-y),p.y<T.y||p.y>D.y)continue;if(p.y===T.y){if(p.x===T.x)return!0}else{const w=y*(p.x-T.x)-Z*(p.y-T.y);if(w===0)return!0;if(w<0)continue;S=!S}}else{if(p.y!==T.y)continue;if(D.x<=p.x&&p.x<=T.x||T.x<=p.x&&p.x<=D.x)return!0}}return S}const i=dr.isClockWise,r=this.subPaths;if(r.length===0)return[];let a,o,l;const c=[];if(r.length===1)return o=r[0],l=new Kr,l.curves=o.curves,c.push(l),c;let h=!i(r[0].getPoints());h=t?!h:h;const u=[],f=[];let d=[],m=0,x;f[m]=void 0,d[m]=[];for(let p=0,M=r.length;p<M;p++)o=r[p],x=o.getPoints(),a=i(x),a=t?!a:a,a?(!h&&f[m]&&m++,f[m]={s:new Kr,p:x},f[m].s.curves=o.curves,h&&m++,d[m]=[]):d[m].push({h:o,p:x[0]});if(!f[0])return e(r);if(f.length>1){let p=!1,M=0;for(let _=0,S=f.length;_<S;_++)u[_]=[];for(let _=0,S=f.length;_<S;_++){const U=d[_];for(let E=0;E<U.length;E++){const T=U[E];let D=!0;for(let Z=0;Z<f.length;Z++)n(T.p,f[Z].p)&&(_!==Z&&M++,D?(D=!1,u[Z].push(T)):p=!0);D&&u[_].push(T)}}M>0&&p===!1&&(d=u)}let g;for(let p=0,M=f.length;p<M;p++){l=f[p].s,c.push(l),g=d[p];for(let _=0,S=g.length;_<S;_++)l.holes.push(g[_].h)}return c}}class D1 extends sr{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}class U1 extends Us{constructor(t=1,e=1,n=1,i={}){console.warn('THREE.WebGLMultipleRenderTargets has been deprecated and will be removed in r172. Use THREE.WebGLRenderTarget and set the "count" parameter to enable MRT.'),super(t,e,{...i,count:n}),this.isWebGLMultipleRenderTargets=!0}get texture(){return this.textures}}return typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169"),{MeshBasicMaterial:Sr,DoubleSide:we,BufferGeometry:Ue,Float32BufferAttribute:$t,PlaneGeometry:Ra,ShaderMaterial:Bs,FrontSide:Fe,MeshStandardMaterial:fh,CylinderGeometry:ka,TubeGeometry:Rl,CatmullRomCurve3:of,LatheGeometry:_o,SplineCurve:nh,Vector2:at,CanvasTexture:Ax,SRGBColorSpace:Ki,ConeGeometry:_l,Quaternion:ls,Euler:Ms,Vector3:R,Group:Da,BoxGeometry:zr,SphereGeometry:So,ExtrudeGeometry:Al,Object3D:$e,InstancedMesh:Ju,TorusGeometry:Cl,VideoTexture:wx,NoColorSpace:ki,Vector4:je,Shape:Kr,Path:xo,ShapeGeometry:Tl,RepeatWrapping:kn,CircleGeometry:xl,MeshPhysicalMaterial:Mf,DirectionalLight:Lf,PCFShadowMap:It,Points:rf,PointsMaterial:Zc,AdditiveBlending:Ks,Color:Dt,Mesh:pi,PointLight:If,Sprite:zu,SpriteMaterial:zc,WebGLRenderTarget:Us,UnsignedByteType:re,LinearFilter:ve,WebGLRenderer:cx,Scene:Nu,FogExp2:tl,PerspectiveCamera:Ui,TextureLoader:S_,HemisphereLight:Tf,EquirectangularReflectionMapping:xi}})();async function cd(){window.studioProxies={shelves:"data:image/webp;base64,UklGRtYEAABXRUJQVlA4IMoEAAAQFgCdASpoACcAPqFGnEomI6KhrDYLsMAUCUJWBjDB8Z1UAbkS7hTCHoq29fO9aaru5lAsZ0XD9nv+e745Rf7HzK43P+J4XeKj3gDebxcWbRc+rsJaNPrrgA34echC3MkO9Gsad9TR4YUPrqPv83afu3xrKtC6rFA8yh9NTrVlOOaR12epnfnbxjNFGFQNkEpoe+bFjGVyACz0hHU+JdPjo/IxHv7Hu7diVPcbMw3e3xM0CNfYhm8SQAD+9rRCL6hpUre24uUVR2xTYSqLB85VF2yTEzMmmsWnv0M2KsQvohrVtibrl/IvM9OOcQSOeuP+qDErEzMYa0lUrbCTy5yO+glVOZip0ifvAmtiViQghRAr08z4AjHYEUmFR14WIbBNRwN5LxiXBTU+cGeC7fDLcRXfn/LCupXx4DviRpTYRAUVnSLHoKk1XedE5APJWNMhFZ5H8r6BDCKFG/k/EaKuookF1fcG5D54cBZ7AedmzO0gXKpF06SW2gAdo+MbufcejoZG+ojUnPW3J994erAaGOF0mcdgQQFQxIf9f9gKcmimRb0J2oBGNInhzZqVVbBDKHRbdIKkT9xTrneqVJ5CETauO4N15mH7yjkw3XNVgPuxINvIpAKDNpuF0vqOFGmBW1DJOr8k/1tmHM9YsAvWXtS+CkXgLxWagg1MMdDiqJhrjyMwQNpjYRYCZx3ycBrwqkFDzXwpdRw6D35hYeW2+5f41MhkELRt+qP7Q+rwx7e3znO/glN3Znrd+V1IVxBWvWeiO49A83EZpuMpRMFfLEt1dxD7ftBAM7BW+NwG0gq6AKs7WdrtPf5Pam/ajuVBFWU8r2BGQp6JyR1M8KqJi2oTMFpBmL7AzelRduKOz6TXip/xz09KI6p8g7802/xIE7DpbTXBclFfm1r+6DFAdFVnE3g9rhsqWSipvOR2oZk4B8AZguQ4crNtObRMR6YuescaIxArhiipG471++Tr4Z+YktVdcUk7j/VTUrEIaP1YWGyXAfoiMJBfFhjylzwH1VNbflmU67KbFH5mVmmVHiIzy3iPHafHZ54PxyQWcmbcz17VIYnD7WDkHeu5UIsqS69cy1+M+Vwt3gqrv/neZbk7eQl7r4cx6dBwKN6kmtw5ajaoQUgQw1hnHMIcDsLZ43FE+96KXE4M1gcfzoAv0RcrG8QTNNY2Yg44CCNWBlA12P59FVuSF28df1o9OVv4zTsPTrEURwjQX6Mi7Dd+5xCy9IeBfoBicmnVY2COS/qkXkhrSN2dnqPFnZH//JCUS5FHqKltwH41Ih9QPfTNQ5VBq8bKvSki81se5QdmT+qU6yl6rsEqGkjyobYhH/FbHZPytkLy8UY6iuhKO9xS1Sx+bCAgqJ0NZElJV3GFMGXqzgC89WcwgxKNKUCEZqMCMO7A0YdjIR0SZ3ktO8kOq8Q1xY6cLTmcLohYrn3KQpdBchI6LJOHMERCnYK0LtfhXfoY5wMoKEB/vexdKtok+RfJW0L6jhoFGXO3t1xz9Mu5/u5rs2SCn9nnF81EcykWAhVTejDhDQ9sg/+pmlRNvME2JJf99cxSRNRDiyKYZ72sKfqU+YBfmD/IoBl3BofMyy33F8g8LMEzv4lGyBc0ZmVV991N8meAAA==",pressureScreen:"data:image/webp;base64,UklGRswDAABXRUJQVlA4IMADAABQEwCdASpoADoAPqFInksmJCKhq3GqOMAUCWMAyMwqDBw+Y+K7mWNp8mjP79vgBYh8xvfmNurQTb6xkcQoeun4u/DllOq+T6Q4DCqX/Phnsh+kDP6t9cx2YljhZFdYHwX8lGoxXuiehlHzCALOXUR4k88xHRztSlg4t1/0LOSTIJYLWRgNQwcbZTCuC9eAR5OWROs00/+3U9sz8ahundOlBIAAAP75Rxzx6wxONIVWGReApLTfsMGAsn9RItP/ozTS3+NJ/VcmcrheW66kRm+tCRolI+0qRlkcnYAePFrZvSqHJYyUJ7Y1UkWEGwDv7z+qSVeAvacpIW2O7aXE4h81MvcvqfSdLDo8RBPR4VBcmXeYxmiF+9mN8An6to9qyO5OHrdKOXsVdbIVvUQd2o2CCTl0y2VEgw159bnS3qysjWcP5Rwr5JYIuZDLfePWpnEjcibHj+UStdz4DHwLolV7ijJi6ln4vWTiF/lg4Zr00SdlfXVCGlsfIhD5UAhZfXb/ghNzA5zNA5RFWtDoaoyU1yIZaWzvfdhdfm6bwiA0QlsGmfLeQFvkGF245lNJFBwGQwjpKooJQiSG/FrymYsgVL7z+swERrUzpyBLrS/Lyu+QMePRtvSF1TEAA4t2pYdoZ/t9emVmb5pZtmRlf/5ZjwQez5MYgYgUzN33vU5AIMEtXkC9FtND1iTBsRHETQjoauZzGzcvYEEsrcmQwxeIqcZOXV1vn/Fj1uOan475G6f3/4OIDD2eLABxFKeyO3TTAIkFP225wOjO6uGbXzfYKkQwVWlQwbDZyE5Pkq9amCR/6vX81aFaSOHprYFBS0dmc+jLfS/UDVTIo7jL7hV9Tix6l+QYV++BpH3OZmm5Lo7f53CzQAK8tM61BLccv/9QY13i8vjxyM+dUgA33m/G4koKOege1GHaiwPTWQuZ5ngtFkTYVH2/AyhDxZMrY8vUP3619eYvgKBqkVqms1A5Xfx5h+cRq3cc/DIG5EQ1pqjtvQQG87+hhbVDmirzfkfHo7gzxiLd2u0rd+6/yzK+aj++TA2S9FCilXQcV1BZsS5m48mM32YrZbyMBWx3a8sDekr6wedP7PYirMMabJaLA4ekUiQpS/TPTrcstTJKrvMG4ib9ZlhLUud0qw6gE2wdpZ+kozDvK/f+cYbIGHoLdCphvp5He4nWK7l2nomtQhne6UYwyaw7Y/OBrWqJrHf+h8OYfxpbPz58xz9uBcAbAwJU0t8r/9U4P/2mtv/pYYZEYAZNVHgOqoCzEacAAAA=","ad-studio-reel-0":"data:image/webp;base64,UklGRuQFAABXRUJQVlA4INgFAABQGACdASpoADoAPqFIm0qmJCIhqlccMMAUCWoRQErbtgAlSV+VwJuI86If9Vz2Hqw/kfQxeiPed95hn33RCL533/ke8fAuPtHIir59o/3PoA9IrQN+7b3o5QCAWaOCBu1C1HNf+8ipA6/gTLvrq9jq1kA7vb9KDraQ0gHcA9q4eyMFFzNlz8wMWf8j2BqijEPR4boHywgYW/FUuJ+HI1CpSj7eI+JsWo94XiiAZnNTpI0IoKJKHqrE6AmIFcdpK7jOBVFW7ReT/lksAAD+/drLwgdHpFb3lwNuzmLZlqj3nGttVGoskiPkrvoVH7ZuvzaTPmwR2DB5qmtpM7NNkyxsV5tN60i7v3BwYLRxyGbAHQJ4ErT+YgnKK2GfdeRvg8EucE/YLNfj9WV4rJumWwAhtyp/bd+uX/xuinT0N4Ox9puZdj/qbLL3oT4hJBLEtSR8mqVMExxN5S3etezjklcSU7q4GzzkKd1iBY+fG+3E8qLAlLKIL16KgxXAFV920hF/M2+IoIhoPL0EZ6+fChphs0+SRogPSp+1IR35l4yyD3zlsEDOIbwpAwDlpwpvrRRAaKIr77x2HL0AOR0PRIZrj6EYfhpaNvUucP3bv9nVD2u/fex0+yI3svzlDkdClM8Y+7CKxeBeFYzV3OkSNxE5SWzOtZoOOnMUg9z2bIe5lEl2YT5mWDcHcTn3Fdpdx1davCMyOf6Hp/FYmfp+XFSaZDy4/GHhMIgb6veNPrmduqDg3Ccf6hQR/I86lyVLsDGa37PmGT4M1av04Kf4iLF+GwRyYSP+juNcu3OT7QxJCAhzanlvYjRHqnjRtNDxy0kYtVdecDaiVJe1wjVmKchTzdi7XyC9t5eHJb15xUK6+GlDKaPLLezidKYo1607lCCkzHYo84lWTH3RjMsYC8rT/uLNaHAKDfPCM0Z+2YLCFb0jdUVV8kAzSqxmyLYn4/2bk4PWjr0Isw1baDt8DyQJrfj1IyX42P49ZLJtDvTo9PwtpU+xGR2Lp1Buh+EkVQ+FW9RQzu1TSMOhsM+2x2kz17z12fRcPvIWQ4yRa0sxz09Qv/6bWDbjR4LmlycZK241GasAuo2Fu5EBEUO591mvFM0yCDGHIRFFr7NueGC6Fc0PbLUExfonFYIqdV4exsHz4+W9ecB/RlT9sCnxD+N6RCi3arVOnZNnLTgC8OTuhEka3Buk6oQ5rsi4i6pT/5R9bdXA++LzNJd9fKkDE/GuZ1AX4uvK18Vn9vj7IJcYrMLiLhmWYom78G4XYDTKBPd+he5LCeNh7PV9h/EAaJVy44rRKSrYhbzn2Ljs+i7zxtebM5sVJdEmgLrc+pRJRGSleD6XL4nVF7eZ8cvBaHbhujt3g+X7Mo2KkSz8ccfH82+9fjc1IkutExYtC7q+acO10tTjnWLKlbHF4KVPaqJtC1ThZdl5wknfHZrD5/INCpR8ZTnzeS2l+xDRaLonms5vrWJw5eHs6aYF1rY19Ndj9HaXWNAHePc6G/hbHR6YN/036FptC9U0OQzMIRUuZ+GQoDfQqcM0BniYa/WQubDANkI40zezZ52vWyCMWgT5zRRtljvqcT1+8SvBx5GNt/NhZiMcdn5GCwsEoRkvUv1K7uYEkAE8kc2c7wiaVW0ijUEBYrB781SQKhyk0jsFD87b5e5yncGU9ToZS1bGzhre/Bna2oCZcRFpaad0sYydqt/tOVcacRfPwMaF9KMX6ZZHczExANVgUVKS9c6Aw59EGlETnnzEOEVpqwEbn8sF7T8UMi+OBmOGqVukcg8CLzkBiBTHX6aUiDzKuCJbueOuudrtEXAPQxxbU5UMcH04aiIAGhipB+flNZul0l9kZwXh+PZzf6j26diLBfJtgEj1yZPzryaInapL8VQaPiWbggjGywd9Bg3wRU557ndp5eZTXq9dvfiKd+u02HpC1dQA1Q5iv92rEIWGS77a7G3p3agHi98Gb7a66K5R8SmUMV4TBudClPAAAA==","aqua-jam-0":"data:image/webp;base64,UklGRvgEAABXRUJQVlA4IOwEAABQFACdASotAFAAPpU+l0ilo6IhNVZsyLASiWwAnTKvRTSE6y/gNd7nPy4IAPQN+d/YA5wH68eoD9b/R9/Yb3K+gB/VeoX9CjpP/8J/0qFkzhKInfTj5VE3z/d/ZYb8setXzQbA3g4D5U3VNTk3ogxhj4f8LneGz0amCbf5ByNxIto6Rmkr2ndN9gR7KxDtv4yon5XuqSggFuFsFgl+hno64c6g1nMCc8KYYyAA/u3VmzxZNv4V6n/BZMqdMoluNloAee6EQXFhDbZxERWt8AFAZNN7+qDfY7fMnCuXe7kt/FRt451geEZlR6PmTEN+22v1CyIiplpbz3c4ERiKwYgNwkgKn8po1ChKcavRoy46mwUpWLuJfi7Dx31+2rc3t/2BHb0qu1kIfzB+E+xhEL1uK9NrI5CtCql0zKssDc7ovVLH+qIA4XMKzVWr79zZ4JHFXUy+PA+v90si/qe/OGVi6r54bwbUpe1GP2/uLJndGGXwoh3TDSBwtk0mm++/W6lHevwuowq4er2ofNyJ5FCol6fut+kUTrS+JrnheRALBD28Q6EFKARqvGJnuVw1cb21rzt/pYaNK1L7NqnQNJ2vPyX8/f2BV4qLILQXiGf4D7z9RiJzjpzrYTuOtIcrwSbcPthv31hdY7zH0wmjAOk995Lz/7pX5y3SKCT0NFqEH1ByEOTSULkdbhmNSuI6M7T6509e3o76QSDSV0sG412q4TQZ+HLb4c0Jh/VmcJ8ZEd5QwtIbKvz5bZQsf89tsNMKW+6negbK4UDprPIqaF+x6nEh2PfEu53ZPryN31tfx3rJYRfVvyzCwsXv/yGwMEPT36dsxR5LxUamPd2yrExLWCkYgQ5dgyv/z4//v9S+ZcMA9NrJ9jDWJ4/Lm21bE0DqfajDxsRv0+wjsSW14KHtGeqq0+QpHctyLbJuzMuijQYOLalO17+vxZ3JxDBhWLEWTrrts5KswWemFOzyS6ypXwVM0m3Dx7DijatRAEHzRmAz+sW+SGcbNL3nDiPnKmpjRc/RuxQLtz+cf2IrM9QgbhPbWiI8gj9llcB5gcTJUV2CVG3phkwz/4YeiqQ4UBL8UxHXZu1ucSswabbHd10rXbHGiEqe1Q/fJBy6XkK1T/3vWTC4dY55ZiUGhu3eXGfDk+ynJOzRENZqNA8NDl7/3xJGas4ihHOBrA4Pp9f8AgeUT3P+Dkntf40sLhS0yrAaqP0wgF6ocqZUIuiXjLGP2Wwhb3YCB0rC5pFEhR5TW7XXMOquC7utYJeisLe7vm7EBYt5+8nv+pSywN+FVokT6Q+4FOsYV05jz0BKou3qW9Cv52/J/86y6l+RHI6PYF0fCBmWzQsN/3paz8Eoqhze2H7GPPNmmeSfWPOxtwgBP3dPypXpn1+CvR7XG6KAwnWW3TFZAiETVrxcnIY0jVYwWaYwAD+c5KnxT1aoD5fVh5f1nZ1H56+o8BF1SC82Qugwi9vxsb39GVIvFFOjByuatCeDMpipWGXvjqJFPh0OkLGCQX016Rhb+Z0lCBh/lsc7dr6dpqgbjtrM40+oLAQ00O3GtexfBsytkvFPoIhexa8kxphr6DOIzlJgHfsk/tTVYYsOsvEjtqPIj69ywGDSsNQJz/nac9bI/n641VeNTD5b0gDt4oWpqsMYx8jkmH40TBIbXrGlY0oAAAA=","lift-off-0":"data:image/webp;base64,UklGRlQEAABXRUJQVlA4IEgEAACwEgCdASotAFAAPqFAm0imI6KhLNgNUMAUCWwAnTMJixyaLB/k9qFLFYS9X+2j8xfnD+jPzo+pP59v2e/8JaXDR3Uz9Vwc7G5dDBPSRtLLLw+Ck5JZoCLEeoAR+1BpS+iHbPKKdMAeUYYETNcSQ2pkt4yLuQGPKoZ+s7IDZ4j0q3wNSTd6bCcvw27L+l9bcKsw/o+e7BJNxuTRufL8AAD+568yvN6c0CkA/IU29pK3tK1cpM7n9Q4zgDIs/O5nuwylJN4inPvf/D58P0fA1OQNow//j9OW+JWHxihTo60jrfTbj7cpWRmgpPWahnSrgIDWw6hXJ0sUA+NrpJkqFgU3YvsxMq7f+hO7iX5IXloAQ9zBhsEaMYGAPek3GHYe2X0vp26L3kt0q8/LFJCk0IuB2DAUiDwaFEWyaGKFHanik9RaKAW/Ltyd/S7vhuzLMXzjECM6Ly6C2bcGnKUxFV6XZP8IAUcIelIXPz5hnG5mKjm/SU10B1oK5vaqxD+Ax+twboVLTAniJWIFSw1FvipAhCys/99Lm+UOZ68el+ycOfGjmzv8a2Lcs0dL1L1K1iQRSVbjZswfpXi4Pv5eFnEI7JOR33fmDEh7dyCl6hmXjYemxeRih5AtmnZ045uebE7agxVbR+KoS6OOT7NgsRGckbMh2l7Hu/57H3WQPacjN0P9llLElN08AO6MebLUZ2WoV6w6I6Z/yl0FCLGBXQ0OlYEEf/OrK2BaPXVcpyn+N86ftMKDDm3rUYx2f4e4gsKlijMb472ARq+7cWV/sxZeI9YyviUqzojEdEt2xiU6slHIrDcYDeCEDQhNpneQSNnc9XJLvQcDpFvGuB/JA0ZvgHdwGziuVh6721o4N7dT0v3qbSSW2BdZo8CLYhs3MiMbXHDHvbqeEjaMSL12rqKB3nvvcC3Rsm9qcyq429XU990EBKwIUny8d4ZDS3crCO2bjvqszqy4rYHHgOs59Y8eV47+hdrxyFd0XJMa6vK0BMv/5dG8EkLjk6kmY7wjPReuUlwKICHZ7oDT9ZLy5gA3+l1lSAN+oSzcO/eXMMmejTABeDJMAo8I11rTNY/c/tF0iWzVtNE314ekxa/qDXuAxWIQsK09IfMPQgVs/RrXVz5g6hXgTpM6nmxl0viyrTtKdoaAnU640JxSEGuu/ysJt7QQp0FvN0LhtuFXfpJSKeZF5PFLCZma+EEHlWQLVExPJMty4yrpeZI984+ur0tcgDOm9IaU5DSDC5KadJLkEPVYLftQzagXAXRNXuwNIUV8wejnFkZ2iBrsjbijEjiOnjP8QKPVkbQpwdSAS+7x/aBOP7rMp00eP84G5ypWUC0AC8hok39E4lvlMmR40kpO0fNqBCHJVzWzCDP9L2SABBgGyBxGklkDUfD4nWNMGEm1iDw17QsmQ8CvoHWg3qHDzq4aAneunciAaRDEOmYt+uVP5quhQAAA","pack-it-shut-0":"data:image/webp;base64,UklGRuIDAABXRUJQVlA4INYDAAAQEgCdASotAFAAPqFKnkwmJCKiJnVaqMAUCWwAnTOmO1+6+Z3WWzWHXsOepLbPeYD9eOoT5GfWN/t37AHSwz7htYVNO13JqrjvRfSeQAsz+/1NPU4v+HAiGhtkovv3ljxYEj/CSCqIQT3DcFNUvY6xbpXXcNhiVAtNjtzggUV9L3P8k8wGQqPsnMYL4p1n9Ntp9kkOVcFurgAA/vfnzE2c1kpjxeVFsoSvbuSJEZvvdR3Pp2GQN5t2JqdW3rEA/ryRfWTffy9SzVf95+qZ+1IqDgLx7m56Q/oWfCW56Zna+/3AK1oMblynMetF9lLht5B76OnjzF8LZeNSmxTzUfGUPAPeHv/d43gMfJ7Ypr2sh78LWBBARXSJuGu4PomgCNbuBJmw4s4DINIumqk078dyh51j+LjrlFECMQ7BLQHct9riKuml7ndRj3lQ1U7/JP1JQB3fof9XuXIVfPJSmIeea20dUGb4pk8gDa2I2AXOCkN2bYax7sAHP9My5aQE97q86VkSX/6WCLKVloxlN+9kd2JZcSJcGUK43hH1ccbDubmDEXbLqy28Qfe1CzVLVW56ptSnhVeeNqSphrUCDB/dKd3HaRk0E9b8qeRudVPvRxchMFf6BJkfPTJeoiUROz2CR8cCHhyiWwQfWjYIH9cA361K3BnTddie/1BPBvehVZe2ySvRjnsLJvzDns9E/GvaSvOH97C248kWr1bKKzI7b74pXR7pxkOOa81Sp2netZ3UAjsewPiHE0mqDXWqclKObBVkGzn6v51vNsAgLUXCgfkRCJxRXkMdGV9WolGAyWvyhepUwAYuhpEk2Y1ZJc66+dFi+RIzSgQGjExm1H+TJsnTvAJWYscMbc9tkU/LP+er0m+7H3Ov8DKgmvO7bHfQnoFb4T0feQMAgTJ9qiAQthKdi7DGY2vyaD+8R7cSGgevOuDq17hAYW6qXs+QPKnum/0H84FEnEBGeugRPOuiYWa+2I2rQu11ZZGbJd4DL7ty2nuFb3qIgY7FZdwb8F0BY26ngIrrI5/s7tfJeXbBG+FGPEHHtlCDSDSSww48uVopcnHFAZ/TNlCBdSYv9BYHoP1j/RUqefWnPA0l8gb31l+F1gQI3LWFTnL7B9fMQkLZ7p/HFf0KPpo23uPI7CheqFvgjoyBnKxvmDPRDZP+66OjSHyyECK36s7MnMVqyuZN0ER12ojGHvVF2HzSV9fr1z9HxdjU+oiq9KocQ2IJBQt/tuI/CdKfoyXW7bHkL8se5L1zpwpXflUh8kDry3vu8YLKSoyczoBPSz74enOxJIJtQAAA","paint-by-logic-0":"data:image/webp;base64,UklGRiIDAABXRUJQVlA4IBYDAAAwDwCdASotAFAAPqFKnksmJCKhpFgM6MAUCWYArDOOf7B+vdhyduldz3oAdKkv25xss/jR8DLA7aL1M4NFaz3EnpE2MykRjMBD6Q7hvrO/BPufhBoC+UN+HPHWkK7lFiskU20l/nu91ziE7p7FXTGTmaOt47rDr347+jiIIDEIWeMAAP78O1dEu2LE+qGgM5RiBm4ITG1/Mmg3CVxeCbfHQZ16Wvq4CFxnopsOpFh0lMmlXsnNz1bRHPsUQm8AHH22rb81YmvWSX2D5hKZS6J+CncaZvTFMXNo/Q6Gqzk5dVw+Um0GFJ5ziv3/l0/OjraV4GeM0UIdjm6MfTfQk903+njuy7bhwzrZBwgBHbhPV1jd+xuu4dYZM3zQY4n3wnLpAQOXn+K0EVolb4S2MMO86+EsZf/o/Qn+gaJViJMqnmzfYTLpMEE942ZtaM6DHCJf9XC/hwPXQewG0i3eL0GXfHQhujnAfVY9WPc2VSGqGz2oHnwo8KQecB2482V/KQgoVibtiZ4OliobUfNJggbSjjULibxJ/R5P0bzhbMTHa/jx5xsJnILobWjU10F5qWM4c7Ea4fZlN8xUYroufEawGKh4aTIPb419TpxvPIjs6ERE3otYk6GVFwumGOgtfBEFFYfoYALXKtyTO7l+0CRPU7UyFTSXY4i3i0DPhGgcxEuK4NOzrxbT85CCOz+v1IAsB3a5DtBLmfbaBPj1MMfDEL76TBKSDoxLwzk3c7C30W9ApIswMuGokN2uOHFSSG2xFhJIckC0U1CcJqOIC6eUj1u2Xlc8GwHnq6A3DHky56kBcnrurKnirVALfbLEV4MtsHQXJkFsI39+Akz227pWBjCcZPibCUpjVGlhkNsp3fpZI93FJLUqRXdQP5OTFQQhoczLet5o/0OTKvNT8F1+YexEQSm5HUWGTsnMF1nzs8tDxQYcwBE9uQMLQdAy9E6uGgybGsCz7LN01fSUe+1damEy9Fns0Kta6F3L5oNwy/hRXuUdI2X+zrqwmjmdi3/Ksxq7nwYD8Y8fY3dyyo6VaskUAAAA","float-out-0":"data:image/webp;base64,UklGRqwDAABXRUJQVlA4IKADAADQEACdASotAFAAPqE6mUimIyIhLvts+MAUCWwAp0eFAr/BvbBwNvXzxemm7zm+7zFi5lMUV0TSvK0mAfqSnKowYKJjYk0AmowktJIXreusByPazQhC7YD7bmhaQiLBaQCjv7DciYZBiEF210Ip+N9Ng0DVZHmIkKznjXBIfaK5HYf8PENFLaySJbyFHYvEAAD++lUwWXxXH9tGaD0KznaKjx1xfrEzSHlg8+Pj0bOytcfUuzUIoLV4f0kb9gyifn+Rt/82yvlPz/9LnsnTaMeLLkl97d27DFQgVfLmIIMjpTMZx4xOyYSzLWEmV71+0Yp0u4AL/Plk7MfSS8uO/4ul9bPpKFiJHj7z78z5DZSvxOeYUfn5Z3gkI6Z5Cr1SL27uFzAG9QMOWwcjpR2dI/5MVDSOjbLahmirUrgIEZ2F0bv8sQf1/Q7+t6QjTyWXngZSZvsUkQYz5ky/vyqLljbzWagrldkv8vG0fc813jaiwSSFi8qSywyjvujmpMXisMVs38tQvHK6L1XIeFZZEtyxzWtFB7qn6PzQP2tImG02qa5SoZtEw3VDOq81M8jHK77eHqKWmbxSShBlPiIPCS7umMCHW6bSpl+d01XoZvmi0H31C/rR01DXhSWnuTuckC45lS6grpDQGleijceBnwNPzBrK+q+NGKvDL8B1H0KqsUCj/uIvGZdMKURfx+uY3mMUqF868d9Wm9Nv5SAMuKHa3Gy2VS50TMK0VO5+6ByGiGKjGnaOSTIadaaMEbMQP6NviwTzjS42BF4irBB+0xUTGbu4OsCddYq4KQyH7SO7QjP1XB0zGc4MEpIlnJCeS3R10uRFKUmHJtjWCQcXJBdt/7MnsXFZh/OJYhUETVx8reE+3i0juezX+dK4hBOtZfCRrtQ4dKWhe/QaBeAMMUCif+9zBExS2bjAKNW1M1lKNknvaYLtV9i6vIodQIROc4il/6l/MdfDJmFLfkQpitvgMSCgrNZSFLltsAuPnWi9UDn+ulOqWX10UfT9+L+Ms39fOORL6g+1Wz1uidXoEANjG6VV1aBKx0SELgPH+1pzVuAL3/L4Msfak+iuQ8Og85BnkIhkJScYfsxGlRPSahBh3JgtPAnEtrUiWBa9iY3VNuvcQ/Bb1TJehWdxha1mzf/Lv8iYsM3cbr6Q0PlP+rJhi0/j0GPcR4Y5QF891hTM7cUnixQnEmEAgXL1plMcEP2vuqODVLNdueF+AAP0O0AA","level-decoder-reel-0":"data:image/webp;base64,UklGRkIDAABXRUJQVlA4IDYDAACQEgCdASpoADoAPp1Em0ilpCKhLJXeGLATiWMAyUSlzmcba+Gf758zdafUr3dGuEyKdehDv5JskvmVbuXrQOelTpsKjjEbaxVmRyGun6h41gOprtVgySKBhj8E4Wg4DFBq5IlhncWMb20pk9reKf4D9bivdXHut8ouxrAmuQMZYLCyhyT3k3+QBztbnZAB+VfvX6glWlpZpORjI9o8AP71e1mfr+mnH0l3re9diWwp/TmVMfvUhOM2SmxtdCKvSi0v1lLrielYcZyO96GwPk/LR3VWjxNnvPbZrhkPtqGB0v3rDxNNHrRHLrByOmSOFr5L8BF+IqRItp1U4lZO+et8xziNfrBJugaIyB0yrgryc/y56128HsyZoH759vwyu64Wv5jPgSAQb8oAfo8vqBs2ErbfF3Ws5LEMnAdnJ8Mz8Xi8APdSwXM4au1kGb5fN1Np2H4b/2emT4HPoYnUnt0Uf6F9z9VcwFV0uei3G/QhvrPNsab0MBt13IEIH2zGlR4Svk4y9fEy9MvcyUFatvGny5O39nMvYXsqBYkfeU3ib4w7PBX+LYQQ9vEtrM4kEOca62Rqkq+10No3W2h9R/0dulFld2zG/DL+eIHUc0BddlVnWFen9dV9Q0ydoerskpcZvJNxqPQom6ZlyOgTDcZvgc0i7Vw/j3anwxpSmXfzL8TpP25n810u7bwn5I/O6LKgahu/ypeHJR5mtKDLr/C/uMVKYibZiAlqc+vuSaz2tHP6MDSqAHZMkiWQ95FzivYZwSC35koGZRwA5apGQhoTOULHnc0M/wluBi38GrSHRTMHrOLwEHnQ8jwpcFfgbOxXwNhkarpbnfi6M3yVl3noMcTyuVP6Js33+C0sbrgsi4qexqAOAtN+JUm/kg/BOcJ4ErWddGVbJKHl1y6J2PbzqQLM++BIYBtS3lcF9QSAUEM4mjLDl0g7Jai/GA9Sym0W+PDvwes5QUAgG6QV90G36um/Ij9xPrYF6QVdpLFCYT8DBccyx4wLvDG2tv28F5a4KQW/MZIlasmC7XxACDOODTSWgN9WRR5MrimyyAzz8y64T0jgHYLIMyo6mPZgRw6CNScAAAA=","game-forge-reel-0":"data:image/webp;base64,UklGRmIFAABXRUJQVlA4IFYFAAAQGQCdASpoADoAPqFEnEsmI6Khq3M7iMAUCWgAwrTC0m65PfeHeL1CR26/mX6HO80bz1Mztur9VXz2PHUyk4syb6V/qvOrys9QbpAfuGcPGIys4RZvD3rseNk1UX2NuVqgGYaNvvGbw0fSZ+NdhVdbof7xC7CcfEacTHBeK40lyxgcyByK4TziK/nASK9nTfHhmXtB/dXhJYyDbCXW/YRpTr//R7wDU9kXBXBf7eoEVHWUZYhu9tyG/6srcjM9KcfhYDFjllabzf87sqftxSUTgAD++/oPPP7yKNury6nXP5NZ3zBKM8a8OWpjr7LUtwIO0zUc17kqZR+vWWCCzY2w5vH8C+5JIUOwgTUtuvo+Bf/r3NpMw3StXpd8Lmt3allCRRaQsQ6EIogOIp5oO+Ca4+qw3Fz8XiIFrlEW+ZHEQ3XlPrBO8VEWGmFaoZsojR7zdCQYFHsHs53VHP87luAMfZqq5hHjdoOFBeHRoXZjh+pQTQpBNho9hEjUvFhjaHPPC5gVbWlVjpR3aS6g4n2g7ueS9J2x3EKm8e/5J+nE/XvCfZOhDsq+Vxr1erFFxNSqvAaT6LPAxuxy21FmEN+c9CJHyjvH5B2ivCI6V8+2DLBc0/QFvfZuFmgyHcY7DY849JybRfbJ7mukdHW6zQ5p1/4nKVw0ueuIQDsdhY7dKT4g3R4wQ5TGUmeqLxLWSBr0DjsaPGLaSJRATjmSi3u+xIH9t5gX907CkMj/q4f8dZanPt75+VK2WJ2NL3ueo9MbklVNoh8B1O7MMKfZ0lX4JZHdDzFwEIwYlKiZtEAIrFX0BwMYhkRoNPKhb2HE2qw+vdg53ejRoEOG7HCyywvwBAqJ/qbFSfBQjxQJ6Glx2z3kOIYmd3plnQXeP7CjaS4PSbjNJ0s5znUEwZiBmIuuY8sM0reczGF0qgBDEzhM6aqeYIW+Sp4SJ3ptfXGwyynr0Dm92n9wLml9/kTPdyLBpBvmd/E0Py4lVeGv0toBsQCsFTTEYsf/wbO6UXraWZyVBDtZoBNx8Gh+maPIr2ap5g0RtBlIy3V6Z/a17wwsPdU3+ZBaUwHv09LaffGsKNZNG+Be6ICCTUNmPV6/pv1oY1aZ84T4c7t5lVkdtjOvJIMUvJnkyG7VKPOVqEzuvD0kM9H5iAwe3ybZX7clyX5cTacDU9kQ3GZ/bF5BXoFP0mSN3RRqplBJQiPm6GhEqDIEJUMgHIDDAwVCNV/qVeWnN7/SuxT30N30Uj3WMzo28CRWQqmI4BpQdhufUsgfNAeiW/KNwiYtvrPfKG0U7URxyD+gol4565AnHT94q2Oo6qoFGHAAIyGdLZYFwy7JU7RNOaiFFbR7DYuGUc0fUcsegCT+ckqIc5aNWC4zg0+KsKwki76fMy7FFbNzQmZrdcRPwFF6ht6U/E7HxSs+yhY7EzIDbJkaOawp//YqVaKR4voc7iCtPd7d809NS74xcN1e6EqSaIxfGtya+3AQKLAuPbQqza75sLpWQUkmWHW40HClY5UafgROrqxN192TKOrkdNc/MyJFoeVJq78J8zQAQMnhBhA1OHoDiEd52WCHj3fsVvWomeeC8lfYa/CGma19s8P4uX6RHHiTenHWrD8glchMmsqfprykmgrnYMp12RLqFZnt1DEk77hygd9vxjgP81tw81ftzIrc6gkMlUhSyfBjdtPUBKuX9Z9PtLwcdCgfSFL/1+t/9TPTQGeCzWiNAGK87vEvdhQb3pueenxH5vVneVfuZLOSWC3J5a4x9qP0wBf/bH1O9qH3A3n/1cgnKNEAqoH5A5gcPFJxNS9FcUAJ6AAA","game-ideas-reel-0":"data:image/webp;base64,UklGRtAFAABXRUJQVlA4IMQFAAAQGACdASpoADoAPqFAm0qmI6Ihpv1dyMAUCWQNucUW6B6plDOWfRR/qt2nzxGmq70R/nKCC3g5o8n3h6neOAoFZV8NT8k+oT0qv2w9lU4iYBQE10jD5K29QbQX8M0FeBQNSL89Iph2q3H2p+1uN8Wwo26QrcGWVCnusMqHSXFh6ePjECjAHN/x4KQE0KWaBqJZv3wf0ymIKsVL1UEFRgQuy2D9Md58hVwlTmJaNOR2H6JlgLLg6UrqVMFRW06LsEWejmeC2hF4eoAA/vv+1J59rV3P2NwP6Gr7OT+3g9yno2CsU5FM689yrht5eazSZxlYaFnXJUUubtQZOLhYj2UA1QMaFK1MgvNvQs0rh2+Zt0AklWSHlCKdh02AKx3of/h6isNplnPujbEPV3g94THOTJNBQvJimxalObLtijknze/2eznNydFJuUwo2lsvN5E6heO5h9AejmKaOU63bKeEBS9C5eGw4HDefqH9qhPQfgDSlf1XUemD6NV+sDo72C0qo0gYplokQUWB8wDhrquQgZrHEAeNCLLZA8s8FfhspgWyl1NdDPSSAOyXvbwhPmRXvnVChyf3XkYHtzvfHmIugjW+umzbpBagfpjXeRqjp3FwlYI+URdqJmWk7oSiS+m9RTB8ckK3yL+/AEVxqx+a8ILz9ku8OPyh9jeACXllriHY/6raU4X0inbuJS03TF1+XqSAnH9/IhpbpzQ+V/+UyKq3ckuSMGZJHCim9Eaokp/JcWZFg2KBgPH7nq8bZeNvUKlyItPQsKgcs6ruP0l1YSTSh/WH53+Gmz5jVYyabQmRZZrH/8mKl/8qbdrMa5kmIX/9KpbfgJMSDGpvrVVWddiQD6837bFD+sGl/uvbkyHsgTP0KZelB+j5X080E7hqVtr0HbTONcXl2rv1dnNkdIj8Vn1MNhiMLo//aJ+yZH+sb3XFlonvFQTjMgrJWziGeRNDjNQrzEna4WRb3IS0kqo09kuSNlgAJeoF/AjK94920gofd5SADjZr+Gx4PSDgkkO3r4+mclOUArCi/3LxMlS2AaeEsIHlakeO4oJIZx9QJohctWb3NvrpcafAmQ8fm0hUmL1w5RQTvU/Zu2TZT92SGI7bALtOJFWUuss+K7l8nSg6D6pvPphUFTKFhbJekYanPkYrVzBVSF+Fxoey0LXyn79NEsalSEMWMg1spHTVhUJhHSnVLHBRZuIAs2X4j9d56SShqTgvnwlzr3kHZn92MBnyrlL687gqVtXSDCQc7HTM+6MO2YtDpsiFKpt6m7NWiOvyk+kCEdmVb6ihY9L8BENTkYYt1t9rZTgQ7uK4GrM/Lr0wbnx1CoonAF77W/YOlPOV27kPKwW2fAvAslu/Ie6h1AGJTR4IEgsfVfEDajmfwxcMB2I69uf46cCp7YSWNVK5ZLwYEi99LhObutjXNoH78nMo93LUYAVW0qG0JeIDXIMTyuzTnJz/RdgT/g8+ncTOMy0lwfnqHnxjqKO0OuPd6iIsJOXgCEM1i/Ji50AOc9ZxiZugsPL1cGMaJHs3ZwJFb8U9QUI+XFaw847Ly2eAGx0BK0FIIV7HxvHVgcRI4IVz6TKsj22e0teY12Su5jSIlGX+vrZ3pBjMlgj1Rr5o9MBs4EL1yifws2XC1sTWBf30lmfPg9O8BGmmOisePFHAhfX+w6CdsqWjHIpo/9hiTREMlCHkMkreY7Ta+zNv25Fm/ldEfGeyc2qvpaQrhtC8mP6pB7CdBn++cK4egbmKUx0UNzB52tFuAVHzytJHL0O52G0P07lId8jK18FlgrTXNN0ydFBVEUuF6QbBgCCc557nFhoFeF9obpv5sAnxWMZOIi6kco4axZKbsLLwLvRVUGM64dBcVDwgMmOuNxanJNWUo2izjEnP91lVqgklPWPvPDiWCmZglkgGlJLjRNwjr7So1RSgp3yRJIesEwL2394DtbAuNuD5Kl9YgAA="},window.studioMaps={room:"art/room.webp","mini-golf-0":"art/mini-golf-0.webp",study:"art/study.webp",shelves:"art/shelves.webp",timber:"art/timber.webp","game-forge-reel-0":"art/game-forge-reel-0.webp","game-ideas-reel-0":"art/game-ideas-reel-0.webp","ad-studio-reel-0":"art/ad-studio-reel-0.webp",pressureScreen:"art/pressureScreen.webp","level-decoder-reel-0":"art/level-decoder-reel-0.webp",ghats:"art/ghats.webp",balcony:"art/balcony.webp",valley:"art/valley.webp",through:"art/through.webp","aqua-jam-0":"art/aqua-jam-0.webp","color-block-rush-0":"art/color-block-rush-0.webp","lift-off-0":"art/lift-off-0.webp","pack-it-shut-0":"art/pack-it-shut-0.webp","float-out-0":"art/float-out-0.webp","paint-by-logic-0":"art/paint-by-logic-0.webp"},window.studioClips={monitor:"art/monitor.mp4","aqua-jam":"art/aqua-jam-preview.mp4","pack-it-shut":"art/pack-it-shut-preview.mp4","float-out":"art/float-out-preview.mp4","paint-by-logic":"art/paint-by-logic-preview.mp4","ad-studio-reel":"art/ad-studio-reel.mp4","color-block-rush":"art/color-block-rush.mp4","lift-off":"art/lift-off.mp4","level-decoder-reel":"art/level-decoder-reel.mp4","game-forge-reel":"art/game-forge-reel.mp4","game-ideas-reel":"art/game-ideas-reel.mp4"}}function hd({T:V,floor:ri,scene:es,camera:pn,rig:Pn,display:vn,screen:On,images:Wi,group:It,V:ai,geom:be,part:Fe,rod:Tt,box:we,bevel:Ce,bar:Ie,sphere:Ks,lit:oi,glow:gi,face:Fi,backdrop:qe,trim:he,curve:_t,ring:Jn,casework:Rr,tex:bi,glowAt:Wn,illum:rn,brass:Je,bronze:Ee,dark:In,ebony:ot,wood:Yt,cream:ke,light:Xi,lacquer:Qn,leaf:Ge,leaves:Bn,vine:ns,tabletopY:Xn,pool:An,ease:En}){const Ci=Math.PI/2,zn=918,ce=ai(32.58,1.905,10.87),Ht=It(ri),Mt=It(Ht),nt=It(Ht);Ht.userData.structure=!0;const yn=(L,Q=16777215)=>new V.MeshBasicMaterial({map:Wi[L],color:Q,side:V.DoubleSide}),Mn=yn("room"),li=oi(4795420,.12,.31),Tn=(L,Q,dt,yt=ce)=>ai(yt.x+(L-836)*(yt.z-dt)/zn,yt.y+(470.5-Q)*(yt.z-dt)/zn,dt),Ts=(L,Q,dt,yt)=>[L/1672,Q/941,dt/1672,yt/941];function ps(L,Q,dt,yt,jt,Be,Dn,bn=Ts(Q,dt,yt,jt),Ii=.001,Cn=ce){const Li=Tn(Q+yt*.5,dt+jt*.5,Be,Cn),Zi=(Cn.z-Be)/zn;return Fi(L,Li.x,Li.y,Be,yt*Zi,jt*Zi,Ii,Dn,bn)}function ci(L,Q,dt,yt,jt,Be=18){const Dn=[],bn=[],Ii=[];for(let Li=0;Li<dt.length;Li++){const[Zi,xs,_s,Xa=1]=dt[Li];for(let rs=0;rs<=Be;rs++){const aa=Math.PI*rs/Be,Dr=.5-.5*Math.cos(aa),$s=xs+(_s-xs)*Dr,tr=jt($s,Zi,yt*Xa*Math.sin(aa));if(Dn.push(tr.x,tr.y,tr.z),bn.push($s/1e3,1-Zi*1.672/941),rs&&Li){let Di=Li*(Be+1)+rs;Ii.push(Di-Be-2,Di-1,Di,Di-Be-2,Di,Di-Be-1)}}}const Cn=new V.BufferGeometry;return Cn.setAttribute("position",new V.Float32BufferAttribute(Dn,3)),Cn.setAttribute("uv",new V.Float32BufferAttribute(bn,2)),Cn.setIndex(Ii),Cn.computeVertexNormals(),be(L,Cn,Q)}const St=new V.PlaneGeometry(1,1,136,16),Zt=St.attributes.position,se=St.attributes.uv;for(let L=0;L<Zt.count;L++){const Q=se.getX(L),dt=se.getY(L),yt=.412+(Q-.5)*2.57;Zt.setXYZ(L,36+Math.sin(yt)*57,1.5+(dt-.5)*63,-Math.cos(yt)*57)}St.computeBoundingSphere();const Lt=new V.ShaderMaterial({uniforms:{pair:{value:Wi.ghats}},side:V.DoubleSide,vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 st;uniform sampler2D pair;
  void main(){
   vec2 uv=vec2(st.x,.503+clamp(st.y,0.,1.)*.493);
   vec3 morning=texture2D(pair,uv).rgb*vec3(.72,.79,.84);
   morning+=vec3(.058,.081,.082)*exp(-pow(abs(st.y-.49)*9.,2.));
   gl_FragColor=vec4(morning,1.);
   #include <colorspace_fragment>
  }`});be(Mt,St,Lt);const Kt=yn("room");ps(Ht,-471,-421,1096,1861,1.73,Kt,Ts(2,0,584,941)).geometry.attributes.uv.array.forEach((L,Q,dt)=>{Q%2===1&&(dt[Q]=.5+(L-.5)*1.98)});for(const L of[30.41,30.563])Fe(Ht,we,ot,L,1.6,1.723,.137,19,.256),Tt(Ht,Ee,L+.059,1.6,1.855,.027,19);const He=yn("room");Fe(Ht,we,li,31.69,1.29,-13.681,6.115,18.697,.309);for(const[L,Q,dt]of[[10,282,.42],[282,404,.59],[404,501,.53]]){const yt=-13.48+dt;ps(Ht,582,L,233,Q-L,yt,He);const jt=Tn(697,Q,yt);Fe(Ht,we,li,jt.x,jt.y-.082,yt-.21,6.11,.172,1.23),Tt(Ht,Ee,jt.x,jt.y-.062,yt+.408,.044,6.11,1)}ps(Ht,586,501,229,274,-13.06,He,Ts(656,506,81,102));const Oe=-12.57;for(const L of[584,651,815]){const Q=Tn(L,470,Oe);Fe(Ht,we,li,Q.x,.58,Oe,.164,20,.414),Tt(Ht,Ee,Q.x+.068,.58,Oe+.221,.03,20)}for(const L of[34.753,53.254,57.4])Fe(Ht,we,ot,L,1.67,-13.78,.28,17.63,.54),Tt(Ht,Ee,L-.13,1.67,-13.478,.052,17.63);for(let L of[-7.57,10.332])Fe(Ht,we,li,44.06,L,-13.76,20.03,.4,.67),Fe(Ht,we,Ee,44.06,L-.177,-13.415,20.03,.048,.034);const We=It(Ht);Fe(We,we,ot,36.885,1.35,-13.45,.176,17.92,.254),Fe(We,we,Ee,36.979,1.35,-13.31,.032,17.92,.034);const xi=new V.MeshBasicMaterial({color:14024702,opacity:.023,transparent:!0,depthWrite:!1});be(We,new V.PlaneGeometry(18.55,17.66),xi,44.031,1.4,-13.474),Fe(Ht,we,li,42.39,10.81,-4.88,33,.5,17.97);for(let L=0;L<31;L++){const Q=4-L*.576;Fe(Ht,we,Yt,42.3,10.44,Q,29,.271,.42),Fe(Ht,we,Ee,42.3,10.29,Q+.196,29,.054,.027)}for(const[L,Q]of[[38.478,-8.147],[49.94,-6.224]])Tt(Ht,ot,L,9.92,Q,.785,1.01),Tt(Ht,Xi,L,9.393,Q,.646,.052),Wn(Ht,bi,L,9.43,Q,2.41,2.41,.49);const an=It(nt,38.81,1.73,3.52);an.rotation.x=-Math.atan2(1.345,14.82);function jn(L,Q,dt,yt,jt,Be=!1){const Dn=yn(L),bn=jt/zn,Ii=yt*Dn.map.image.height/Dn.map.image.width;Dn.fog=!1,Be&&(Dn.transparent=!0,Dn.alphaTest=.012,Dn.side=V.FrontSide),be(an,new V.PlaneGeometry(yt*bn,Ii*bn),Dn,(Q+yt/2-836)*bn,(470.5-dt-Ii/2)*bn,-jt)}jn("valley",440,-65,1460,53),jn("balcony",880,139,750,25.2,!0);const kn=Wn(an,bi,4.47,15.86,-51,15,15,.2);for(let L=0;L<26;L++){const Q=33.12+L*1.129;Tt(Ht,ot,Q,-2.88,-25.7,L%4?.065:.128,7.56),L%4===0&&Tt(Ht,Ee,Q,.408,-25.7,.189,.135)}for(let L of[-6.42,-1.08,-.068,.93])Tt(Ht,ot,47.5,L,-25.7,L===.93?.208:.068,29.6,1),L===.93&&Tt(Ht,Je,47.5,L+.078,-25.685,.084,29.6,1);const un=new V.MeshStandardMaterial({color:7754562,roughness:.24,metalness:.19,map:Wi.timber});Fe(Ht,we,un,44.1,-6.85,-10,39,.41,32);const $n=new V.MeshStandardMaterial({map:Wi.timber,color:9261104,roughness:.67,metalness:.06});Fe(nt,we,$n,50.31,-5.17,-22.52,19.8,.57,2.48);for(const L of[40.97,46.95,53.67,59.65])Fe(nt,we,$n,L,-5.98,-21.99,.61,1.4,.83),Fe(nt,we,Ee,L,-6.53,-21.99,.63,.18,.85);for(let L=0;L<26;L++)Fe(Ht,we,Ee,43,-6.64,-25+L*1.12,30,.018,.017);const on=It(Ht),qn=qe("room"),ks=10.375,Ln=-10.409,Qe=Tn(1248,512,Ln);Rr(on,Qe.x,Qe.y,Ln-.193,ks,4.264,.371,.103,ot),ps(on,1023,422,450,182,Ln,qn,void 0,.075),Tt(on,ot,Qe.x,-1.49,-10.77,.524,1.316),Ce(on,ot,Qe.x,-2.024,-10.737,2.195,.228,.956),Ce(Ht,Ee,Qe.x,Xn+.016,-10.658,10.92,.03,.69),Ce(Ht,In,Qe.x,Xn+.038,-10.658,10.71,.036,.55);const ve=Wn(on,bi,Qe.x+4.937,-1.111,-10.364,.155,.155,.87),ti=(L,Q,dt)=>Tn(L*1.672,Q*1.672,-9.94+dt);ci(Mt,Mn,[[308.2,565,568,.12],[312,564,571,.26],[316,562,581,.44],[322,561,586,.71],[327,558,590,.78],[332,556,593],[336,550,589],[342,541,583],[350,534,578],[361,527,577],[371,524,575],[386,522,576],[391,520,582],[394,519,573,.32],[396,539,558,.17]],.903,ti),ci(Mt,Mn,[[311,588,589],[316,581,589],[324,578,587]],.41,ti),ci(Mt,Mn,[[388,519,534],[392,510,557],[394,514,555]],.11,(L,Q,dt)=>ti(L,Q,1+dt)),An(34.445,-9.363,1.39,1.028);const qi=oi(13131045,.15,.54),ln=oi(1516577,.35,.42),Vn=It(Ht,31.652,Xn,-8.932);An(31.652,-8.932,1.803,1.386),Tt(Vn,Ee,0,.086,0,2.405,.173),be(Vn,new V.CylinderGeometry(.81,1.143,.252,64),qi,0,.272,0),Jn(Vn,Je,0,.244,0,1.08,.03,1),Tt(Vn,In,0,.423,0,.74,.13);const re=[[-.05,.514],[-.981,2.877],[1.349,4.631]];for(const[L,Q]of re)Tt(Vn,Ee,L,Q,0,.392,.564,2),Tt(Vn,Je,L,Q,.293,.274,.133,2),Tt(Vn,In,L,Q,.368,.171,.077,2),Ce(Vn,Je,L,Q,.411,.133,.031,.016,0,0,.46);for(let L=0;L<2;L++)for(let Q of[-1,1]){const[dt,yt]=re[L],[jt,Be]=re[L+1];_t(Vn,[[dt+.102*Q,yt,.104*Q],[(dt+jt)*.5+.102*Q,(yt+Be)*.5,.104*Q],[jt+.102*Q,Be,.104*Q]],.052,L?qi:Je)}const is=[];for(let L=0;L<=104;L++)is.push(ai(.03-.77*L/104,.676+1.847*L/104+.056*Math.sin(L*.97),.186+.053*Math.cos(L*.97)));be(Vn,new V.TubeGeometry(new V.CatmullRomCurve3(is),138,.012,5,!1),Ee),_t(Vn,[[0,.14,-.273],[-1.16,2.836,-.255],[1.047,4.52,-.229],[1.41,5.342,-.09],[1.992,5.058,.06]],.027,In);const wi=It(Vn,2.335,4.172,.24);wi.rotation.set(-.056,0,.354);const Yi=[[.34,.942],[.39,.852],[.414,.367],[.556,.284],[.754,.19],[.897,.045],[1.016,-.153],[1.054,-.342],[1.084,-.452]],_i=new V.LatheGeometry(new V.SplineCurve(Yi.map(L=>new V.Vector2(...L))).getPoints(48),80),Ye=oi(12272155,.13,.53);Ye.side=V.DoubleSide,Ye.envMapIntensity=.36,be(wi,_i,Ye),Tt(wi,Ye,0,.914,0,.695,.062);for(let L=0;L<14;L++){const Q=Math.PI*L/7;Ce(wi,In,.401*Math.sin(Q),.608,.401*Math.cos(Q),.073,.239,.018,0,Q,0)}Jn(wi,Je,0,-.47,0,1.087,.033,1),Jn(wi,Ee,0,.377,0,.414,.022,1),Tt(wi,gi(16768932),0,-.454,0,2.11,.047);const hi=Wn(wi,bi,0,-.65,.52,4.4,4.4,.27);rn(Ht,16758118,13,34.118,.984,-8.014,6.98),An(34.08,-7.906,4.04,3.43,"255,202,126",.37);function Oi(L,Q,dt){const yt=document.createElement("canvas");yt.width=L,yt.height=Q,dt(yt.getContext("2d"),L,Q);const jt=new V.CanvasTexture(yt);return jt.colorSpace=V.SRGBColorSpace,jt.anisotropy=6,jt}const Ri=It(Ht,42.65,Xn,-7.184);An(42.675,-7.19,5.3,2.1);const Ds=Oi(1536,616,(L,Q,dt)=>{L.fillStyle="#3d3025",L.fillRect(0,0,Q,dt);let yt=89;for(let jt=0;jt<6e4;jt++){yt=yt*16807%2147483647;const Be=Q*yt/2147483647;yt=yt*16807%2147483647,L.fillStyle=jt%2?"#ffa85413":"#09070719",L.fillRect(Be,dt*yt/2147483647,1.6,2.7)}L.strokeStyle="#bf9266",L.lineWidth=2.2,L.setLineDash([10,7]),L.beginPath(),L.roundRect(12,11,Q-24,dt-22,21),L.stroke(),L.shadowBlur=23,L.shadowColor="#080400",L.fillStyle="#170f09",L.fillRect(110,58,973,333),L.beginPath(),L.ellipse(1224,248,73,125,.25,0,Math.PI*2),L.fill(),L.fillStyle="#cf995b",L.font="bold 19px serif",L.fillText("K   C",1430,570)});Ce(Ri,ln,0,.028,0,7.68,.056,3.05),Fi(Ri,0,.06,0,7.65,3.024,.117,new V.MeshStandardMaterial({map:Ds,roughness:.8})).rotation.x=-Ci;const ui=It(Ri,-.81,.081,-.396);ui.rotation.x=.052,Ce(ui,Ee,0,.062,0,4.797,.145,1.652),Ce(ui,Je,0,.123,0,4.79,.037,1.655),Ce(ui,ot,0,.174,0,4.772,.086,1.616);const Gt=oi(2901827,.23,.54),ee=oi(15124898,.16,.46),ye=["~1234567890-+   "," QWERTYUIOP[]   "," ASDFGHJKL      "," ZXCVBNM,./     ","                "],qt=Oi(1536,480,(L,Q,dt)=>{L.font="bold 32px sans-serif",L.textAlign="center",L.textBaseline="middle";for(let yt=0;yt<5;yt++)for(let jt=0;jt<16;jt++){const Be=jt>0&&jt<12&&yt<4,Dn=yt===0&&jt===0||jt===14&&yt===2;yt===4&&jt>=4&&jt<=10||(Ce(ui,Dn?qi:Be?ee:Gt,(jt-7.5)*.284,.281,(yt-2)*.286,.255,.137,.243),L.fillStyle=Be?"#231615":"#f9ddad",ye[yt][jt]!==" "?L.fillText(ye[yt][jt],jt*96+48,yt*96+48):L.fillRect(jt*96+33,yt*96+46,30,5))}});Ce(ui,ee,-.142,.281,.572,1.957,.139,.24);const De=be(ui,new V.PlaneGeometry(4.544,1.43),new V.MeshStandardMaterial({map:qt,transparent:!0,depthWrite:!1,roughness:.68}),0,.354,0);De.rotation.x=-Ci;const ue=It(Ri,2.207,.154,-.408);ue.rotation.y=-.172,Fe(ue,Ks,ln,0,.069,0,.733,.386,1.128),Fe(ue,Ks,Gt,0,.115,-.051,.736,.366,1.036),Tt(ue,Je,0,.282,-.196,.155,.071,1),_t(ue,[[0,.29,-.057],[0,.237,-.404],[0,.134,-.563]],.012,In),_t(Ri,[[2.302,.121,-.93],[2.235,.09,-1.51],[1.74,.079,-1.832],[.51,.068,-1.767],[-.32,.058,-1.32]],.024,ln);const xe=It(Ht,47.576,Xn,-8.835),Sn=Oi(512,256,(L,Q,dt)=>{L.fillStyle="#c39864",L.fillRect(0,0,Q,dt),L.fillStyle="#28584e",L.fillRect(0,124,Q,132);for(let yt=0;yt<32;yt++)L.beginPath(),L.arc(yt*16,123,8,0,Math.PI*2),L.fill();L.fillStyle="#dea753",L.fillRect(0,148,Q,4);for(let yt=0;yt<34;yt++)L.fillRect(yt*15,174,2,66)}),xn=[[.025,.119],[.32,.12],[.424,.19],[.496,.89],[.485,1.197],[.466,1.23],[.43,1.206],[.42,1.142],[.401,.39],[.013,.32]],vi=new V.MeshStandardMaterial({map:Sn,roughness:.308,side:V.DoubleSide});be(xe,new V.LatheGeometry(xn.map(L=>new V.Vector2(...L)),54),vi),Tt(xe,Ee,0,.049,0,1.44,.088),Tt(xe,Yt,0,.107,0,1.364,.063),Jn(xe,Je,0,.127,0,.653,.017,1);const yi=oi(4662030,.17,.22);Tt(xe,yi,0,1.147,0,.849,.014),Jn(xe,ke,0,1.156,0,.389,.013,1),_t(xe,[[.421,.989,0],[.753,1,0],[.829,.716,0],[.681,.458,0],[.414,.44,0]],.075,Gt),Jn(xe,Je,0,1.219,0,.447,.02,1),An(47.58,-8.829,1.027,.906);const Pi=It(nt,36.028,Xn+.711,-9.727);Pi.rotation.set(-.217,-.152,-.096),Ce(Pi,ke,0,0,0,1.92,1.397,.044),Fi(Pi,0,.066,.027,1.802,1.175,.007,yn("mini-golf-0",11900532)),Ce(Pi,Ee,0,.686,.061,.345,.168,.069);for(let L of[-1,1])_t(Pi,[[L*.124,.724,0],[L*.106,.885,.042],[0,.908,0]],.012,Je);_t(Pi,[[0,.28,-.05],[0,.12,-.224],[0,-.558,-.62]],.036,Ee);const ra=It(Ht,33.421,Xn,-9.459);An(33.39,-9.459,.67,.564),Tt(ra,Gt,0,.47,0,.722,.94);for(let L of[.048,.777,.871,.953])Jn(ra,Je,0,L,0,.364,.025,1);for(let L=0;L<8;L++){const Q=It(ra,Math.sin(2.4*L)*.11,.737,Math.cos(2.4*L)*.12);Q.rotation.z=.19*Math.sin(L*2.4),Q.rotation.x=.18*Math.cos(L*2.4);const dt=1.422+.067*L;Tt(Q,[ke,Gt,qi,ln][L%4],0,.117,0,.077,dt),Tt(Q,Je,0,.102+dt*.5,0,.083,.088),be(Q,new V.ConeGeometry(.039,.144,8),ke,0,.198+dt*.5,0)}const ms=It(nt,40.027,Xn,-9.738);ms.rotation.y=-.121,An(40.027,-9.74,1.549,1.129);for(let L=0;L<2;L++){const Q=It(ms,0,.142+L*.262,0);Q.rotation.y=L*.18,Ce(Q,ke,0,0,0,1.91,.199,1.241);for(let dt of[-1,1])Ce(Q,L?Gt:qi,0,dt*.108,0,1.979,.042,1.303);Ce(Q,L?Gt:qi,0,0,.638,1.983,.251,.071);for(const dt of[-.793,-.719,.719,.793])Ce(Q,Je,dt,0,.677,.029,.22,.015);Ce(Q,Je,0,0,.677,.569,.044,.016)}for(let L=0;L<4;L++){const Q=It(ms,.51,.565+L*.02,.19);Q.rotation.y=.285*L,Ce(Q,ke,0,0,0,1.356,.018,.461),Ce(Q,[qi,Gt,Ee,ln][L],.259,.012,0,.76,.01,.393)}const Bi=It(Ht,49.922,Xn,-9.174);An(49.882,-9.17,1.55,1.329),be(Bi,new V.CylinderGeometry(.81,.638,1.14,48),Gt,0,.58,0),Tt(Bi,In,0,1.152,0,1.58,.03),Jn(Bi,Je,0,1.161,0,.809,.038,1);for(let L=0;L<17;L++){const Q=It(Bi,0,1.11,0);Q.rotation.set(.2+L%6*.152,L*2.4,0,"YXZ");const dt=1.39+L%5*.231;Tt(Q,Bn[1],0,dt*.28,0,.031,dt*.56),Fe(Q,Ge,Bn[L%3],0,.81*dt,0,.82,dt*.9,.89)}const Cs=It(Ht,46.607,Xn,-6.719);Cs.rotation.y=.702,Cs.scale.setScalar(.816),An(46.607,-6.719,2.106,1.418);const Vs=[];for(let L=0;L<=48;L++){const Q=L*Math.PI/48;Vs.push([Math.cos(Q)*1.207,.451+.217*Math.sin(Q),-.18-1.304*Math.sin(Q)])}_t(Cs,Vs,.162,ke),_t(Cs,Vs.map(([L,Q,dt])=>[L,Q-.051,dt]),.134,Ee);for(let L of[-1,1]){const Q=It(Cs,L*1.03,.576,0);Q.rotation.z=L*.22,Tt(Q,ke,0,0,0,1.154,.418,1),Tt(Q,Je,L*.212,0,0,1.055,.11,1),Tt(Q,ke,L*.283,0,0,.96,.124,1),Tt(Q,Ee,L*.35,0,0,.663,.018,1),Tt(Q,ln,L*.366,0,0,.62,.025,1);for(let jt=0;jt<24;jt++){const Be=jt*Math.PI/12;Tt(Q,Je,L*.382,.233*Math.cos(Be),.233*Math.sin(Be),.027,.014,1)}const dt=Jn(Q,Je,L*.363,0,0,.361,.02);dt.rotation.y=Ci,Ce(Q,Je,L*.047,.418,-.332,.127,.167,.619,-.814);const yt=Jn(Q,In,-L*.255,0,0,.405,.157);yt.rotation.y=Ci}const gr=rn(Ht,16756317,13,41.1,.21,-9.99,8.644),Ai=rn(Ht,16762242,8,46.11,-.203,-8.458,4.4),Rs=It(Ht,54.88,-6.64,-12.73);be(Rs,new V.CylinderGeometry(1.466,1.05,2.218,32),li,0,1.109,0),Jn(Rs,Ee,0,2.164,0,1.455,.069,1);for(let L=0;L<13;L++){const Q=L*2.39,dt=5.43+L%6*1.466,yt=1.33+L%4*.417,jt=Math.sin(Q)*yt,Be=Math.cos(Q)*yt*.41;_t(Rs,[[0,2,0],[jt*.205,dt*.676,Be*.21],[jt,dt,Be]],.045,Bn[0]);const Dn=It(Rs,jt,dt,Be);Dn.rotation.set(.341,Q,-.46,"YXZ"),Fe(Dn,Ge,Bn[L%3],0,1.381,0,1.432+L%4*.115,2.82,1.143)}for(let L=0;L<6;L++)ns(Ht,32.32+L*.57,10.306,-12.062,13+L*11%23,.319),ns(Ht,50.014+L*.59,10.32,-12.28,12+L*7%19,-.371);ns(Ht,38.15,10.53,-12.559,9,1.595),ns(Ht,38.33,10.5,-12.611,14,1.001),ns(Ht,37.98,10.63,-12.649,8,-.391);const gs=[];for(let L=0;L<=48;L++){const Q=L/48;gs.push([34.74+18.39*Q,9.82-1.67*Math.sin(Q*Math.PI)+.135*Math.sin(Q*6.28),-13.095])}_t(Ht,gs,.023,ln);const Hs=gi(16768416);for(let L=1;L<12;L++){const[Q,dt,yt]=gs[4*L],jt=.18+L%3*.094;Tt(Ht,Ee,Q,dt-jt*.5,yt,.041,jt),Tt(Ht,ln,Q,dt-jt,yt,.123,.124),Fe(Ht,Ks,Hs,Q,dt-jt-.143,yt,.194,.247,.194),Wn(nt,bi,Q,dt-jt-.147,yt+.097,1.29,1.3,.61)}const Js=.189,Hn=ai(31.368,Xn+.067,-6.139),Pr=new V.Quaternion().setFromEuler(new V.Euler(-Ci,-1.279,0,"YXZ"));An(Hn.x,Hn.z,1.39,.776);const Ps=It(Ht,Hn.x,Hn.y,Hn.z);Ps.quaternion.copy(Pr),Ps.scale.setScalar(Js);const Qs=Hn.clone().add(ri.position);function ei(L){const Q=L?Ps:es;vn.parent!==Q&&Q.add(vn),vn.visible=!0;for(let dt of vn.children)dt.visible=!0;On.material.depthTest=L,On.material.depthWrite=L,On.material.transparent=!1}function Ir(L,Q,dt){Hs.color.setHex(L?13613454:16767891),gr.intensity=L?3:19,Ai.intensity=L?5:8,Mt.visible=L,nt.visible=!L,on.position.y=L?0:-5.428*En(10.075,10.437,Q),on.visible=on.position.y>-5.26,qn.uniforms.brightness.value=L?1:.035*(1-En(10.24,10.59,Q)),We.position.x=L?0:-1.793,Kt.color.setScalar(L?1:.412),He.color.setScalar(L?1.02:.814),hi.material.opacity=L?.24:.31,ve.material.opacity=.6+.21*Math.sin(dt*2),kn.material.opacity=.18+.02*Math.sin(dt*.52),(L||Q>=3)&&(ei(!0),On.material.uniforms.time.value=dt,On.material.uniforms.dark.value=L?0:1,On.material.uniforms.shine.value=L?.13*(1-En(0,1,Q)):0,On.material.uniforms.cut.value=-.09)}const ss=new V.Quaternion,js=new V.Quaternion;function Lr(L){const Q=En(0,1,L),dt=.721*En(1.01,1.42,L),yt=En(1.01,1.43,L),jt=9.18+.76*(1-yt)-dt*10.45;js.setFromEuler(new V.Euler(-.18,0,.27,"XYZ")).invert().slerp(ss,yt),Pn.position.copy(Qs);const Be=En(.354,1,L),Dn=En(.12,.89,L),bn=new V.Quaternion().setFromEuler(new V.Euler(-1.404*Dn,0,-1.45*Be,"XYZ"));Pn.quaternion.copy(bn).slerp(js.premultiply(Pr),En(.38,1,L));const Ii=(ce.z-Hn.z)*Math.pow(jt*Js/(ce.z-Hn.z),Q),Cn=(ce.x-Hn.x)/(ce.z-Hn.z),Li=(ce.y-Hn.y)/(ce.z-Hn.z),Zi=Cn+((399-399*yt)/zn-Cn)*Q,xs=Li+((-25+25*yt)/zn-Li)*Q;pn.position.set(Ii*Zi,Ii*xs-1.41*yt*Js,Ii),pn.quaternion.identity()}return{opening:Lr,update:Ir,dock:ei}}function ud({T:V,scene:ri,images:es,camera:pn,rig:Pn,renderer:vn,display:On,screen:Wi,geom:It,rounded:ai,lit:be,glow:Fe,lightTexture:Tt,glowAt:we,illum:Ce,ease:Ie,smooth:Ks}){const oi=Math.PI*2,gi=(v=0,N=0,I=0)=>new V.Vector3(v,N,I);let Fi=9516;function qe(){return Fi=Fi*16807%2147483647,Fi/2147483647}const he=(v,N=0,I=0,O=0)=>{let F=new V.Group;return v.add(F),F.position.set(N,I,O),F},_t=he(ri),Jn=[],Rr=[],bi=Tt(),Wn=new V.BoxGeometry,rn=new V.SphereGeometry(.5,20,12),Je=new V.CylinderGeometry(.5,.5,1,20),Ee=new V.ExtrudeGeometry(ai(.93,.93,.046),{depth:.92,curveSegments:4,bevelThickness:.04,bevelSize:.035,bevelSegments:2});Ee.center();const In=be(11423268,.68,.32),ot=be(14589522,.84,.22),Yt=be(7094559,.74,.35),ke=be(1516832,.58,.32),Xi=be(12338720,.39,.34),Qn=be(1577483,.18,.46),Ge=be(15717281,.15,.48),Bn=Fe(16769188),ns=Fe(16748846),Xn=be(3558430,.16,.48),An=be(7504182,.09,.45),En=be(6501401,.15,.43),Ci=new V.Object3D,zn=new Map;function ce(v,N,I,O,F,J,j,At,ft,pe=0,ze=0,Nn=0){const fi=[v.id,N.id,I.id,v===_t?Math.floor(O/8):0].join(":");zn.has(fi)||zn.set(fi,{shape:N,g:v,m:I,parts:[]}),Ci.position.set(O,F,J),Ci.scale.set(j,At,ft),Ci.rotation.set(pe,ze,Nn),Ci.updateMatrix(),zn.get(fi).parts.push(Ci.matrix.clone())}function Ht(){for(const{g:v,m:N,shape:I,parts:O}of zn.values()){const F=new V.InstancedMesh(I,N,O.length);O.forEach((J,j)=>F.setMatrixAt(j,J)),v.add(F),F.computeBoundingSphere()}zn.clear()}function Mt(v,N,I,O,F,J,j,At,ft,pe,ze){ce(v,Ee,N,I,O,F,J,j,At,ft,pe,ze)}function nt(v,N,I,O,F,J,j,At=0){ce(v,Je,N,I,O,F,J,j,J,At===2?Math.PI/2:0,0,At===1?Math.PI/2:0)}function yn(v,N,I,O){const F=new V.CatmullRomCurve3(N.map(J=>gi(...J)));return It(v,new V.TubeGeometry(F,36,I,9,!1),O)}function Mn(v,N,I,O,F,J,j,At=0){const ft=It(v,new V.TorusGeometry(J,j,8,56),N,I,O,F);return ft.rotation.x=At*Math.PI/2,ft}const li=new V.PlaneGeometry(1,1,6,10),Tn=li.attributes.position,Ts=[];for(let v=0;v<Tn.count;v++){const N=Tn.getX(v)*2,I=Tn.getY(v)+.5,O=.475*Math.pow(Math.sin(I*Math.PI),.79)*(.66+.65*I);Tn.setXYZ(v,N*O,I-.5,.27*I*I-.18*Math.pow(Math.abs(N),.66)*O);const F=Math.abs(N)<.1?1.22:.79+.183*Math.sin(I*15);Ts.push(F*(.6+I*.48),F*(.7+I*.4),F*.94)}li.setAttribute("color",new V.Float32BufferAttribute(Ts,3)),li.computeVertexNormals();const ps=[2444585,5139500,7833398].map(v=>new V.MeshStandardMaterial({color:v,side:V.DoubleSide,roughness:.36,vertexColors:!0}));function ci(v,N,I,O,F,J){const j=[];for(let At=0;At<=F;At++){const ft=At/F,pe=At%2?1:-1,ze=N+J*ft+.12*Math.sin(ft*7),Nn=I-ft*F*.14,fi=O+.12*Math.cos(ft*9);j.push([ze,Nn,fi]);let _n=(.65+qe()*.52)*(1-ft*.46);ce(v,li,ps[At%3],ze+pe*.128*_n,Nn-.183*_n,fi,.334*_n,.533*_n,.36*_n,-.06+qe()*.7,-.57+qe(),Math.PI+pe*.735)}yn(v,j,.013,Xn)}function St(v,N,I,O,F){nt(v,Yt,N,I+3.7,O,.044,7.1),nt(v,ot,N,I+F*1.22,O,F*.92,F*.84),nt(v,ke,N,I+F*1.48,O,F*.94,.055),ce(v,rn,Bn,N,I,O,F*2,F*2,F*2),Mn(v,ot,N,I,O,F+.014,.016,1),we(v,bi,N,I,O+F,F*10,F*10,.72)}function Zt(v,N,I,O,F,J=0){const j=he(v,N,I,O);Jn.push({g:j,v:J===1?-.1:.145}),nt(j,Yt,0,0,-.05,F*2.01,.16,2),nt(j,J===2?ke:In,0,0,.04,F*1.94,.14,2),Mn(j,ot,0,0,.115,F*.95,.036);for(let At=0;At<6;At++){const ft=At*oi/6,pe=F*.58*Math.cos(ft),ze=F*.58*Math.sin(ft);nt(j,Qn,pe,ze,.116,F*.45,.026,2),Mn(j,Yt,pe,ze,.12,F*.223,.016)}if(nt(j,ot,0,0,.09,F*.43,.37,2),nt(j,ke,0,0,.3,F*.25,.08,2),J<2)for(let At=0;At<26;At++){let ft=At*oi/26;Mt(j,ot,F*Math.cos(ft),F*Math.sin(ft),.014,F*.17,F*.116,.17,0,0,ft)}}const se=["aqua-jam","color-block-rush","lift-off","pack-it-shut","float-out","paint-by-logic","level-decoder-reel","ad-studio-reel","game-ideas-reel","game-forge-reel"],Lt=!!studioClips.monitor;Lt&&se.push("monitor");const Kt=se.map((v,N)=>{let I=document.createElement("video");I.loop=!0,I.playsInline=!0,I.muted=!0,I.preload="none";const O=new V.VideoTexture(I);return O.colorSpace=V.NoColorSpace,{id:v,node:I,texture:O,on:!1,has:!1,uniforms:[],backup:es[v+"-0"]||es.room}});function Ae(v){for(const[N,I]of Kt.entries()){const O=6.42+.075*(N%3),F=N<3?v>5.27&&v<O:N<6&&v>=O&&v<7.51,J=!document.hidden&&!panel.open&&!still&&((Lt?N===10:N<4)&&v<.46||N===1&&v<1.65&&(!Lt||v>.055)||N===2&&v>4.28&&v<=5.27||F||N===6&&v>7.49&&v<8.63||N===7&&v>3.79&&v<4.64||N===8&&v>8.38&&v<9.58||N===9&&v>=9.43&&v<10.61);if(((N===10?!1:N>=8?v>N+.02&&v<N+2:N===7?v>3&&v<4.98:N===6?v>7.09&&v<8.92:N===2?v>4:v>5&&v<7.9)||J)&&!I.node.hasAttribute("src")&&(I.node.preload="auto",I.node.src=studioClips[I.id]),J!==I.on&&(I.on=J,J?window.filming||I.node.play().catch(()=>{}):I.node.pause()),I.node.readyState>=2&&!I.has){I.has=!0;for(const At of I.uniforms)At.value=I.texture}}}function He(){for(const v of Kt)v.node.pause(),v.on=!1}const Oe={room:[0,1,2,3].map((v,N)=>[Lt?10:v,1040+N*106,431,92,159,5]),gallery:[[0,294,222,275,437,38],[1,699,222,285,437,36],[2,1117,222,277,437,36]],draft:[[8,0,0,1672,941,1]],reel:[[7,0,0,1672,941,1]],decoder:[[6,0,0,1672,941,1]]};function We(v){const N=Oe[v]||[],I={feature:{value:0},brightness:{value:1},plate:{value:es[v]||N.length&&Kt[N[0][0]].backup},time:{value:0},flip:{value:0},liveA:{value:new V.Vector4},liveB:{value:new V.Vector4}};let O="",F="";for(let j=0;j<N.length;j++){let[At,ft,pe,ze,Nn,fi]=N[j],_n="movie"+j;I[_n]={value:Kt[At].backup},Kt[At].uniforms.push(I[_n]),O+="uniform sampler2D "+_n+`;
`;let Ei="(pixel-vec2("+ft+".0,"+pe+".0))/vec2("+ze+".0,"+Nn+".0)";if(v==="gallery"||v==="draft"){let en="reverse"+j;I[en]={value:Kt[At+(v==="draft"?1:3)].backup},Kt[At+(v==="draft"?1:3)].uniforms.push(I[en]),O+="uniform sampler2D "+en+`;
`}F+="{vec2 s="+Ei+"; vec2 sz=vec2("+ze+".0,"+Nn+".0);float radius="+fi+".0;vec2 q=abs(s-.5)*sz-.5*sz+radius;float mask=1.-smoothstep(radius-1.,radius+1.,length(max(q,0.)));",v==="gallery"||v==="draft"?F+="float phase=smoothstep("+(.14+j*.075)+","+(.7+j*.075)+",flip);float yy=s.y+phase;float bend=sin(phase*3.1416);float back=step(1.,yy);s.y=fract(yy);float lip=smoothstep(.003,.04,min(s.y,1.-s.y));vec3 c=mix(texture2D("+_n+",vec2(s.x,1.-s.y)).rgb,texture2D("+("reverse"+j)+",vec2(s.x,1.-s.y)).rgb,back);c=mix(c,mix(vec3(.036,.015,.004),c,lip),bend);c*=1.-.24*bend;":v==="room"&&Lt?F+="vec3 c=texture2D("+_n+",vec2(("+j+".0+clamp(s.x,.003,.997))*.25,1.-s.y)).rgb;c=mix(col,c,liveA["+j+"]);":F+="vec3 c=texture2D("+_n+",vec2(s.x,1.-s.y)).rgb;";const mn=v==="gallery"||v==="draft"?"mix(liveA["+j+"],liveB["+j+"],back)":"liveA["+j+"]";F+="c=mix(c,pow(max(c,vec3(0.)),vec3(2.2)),"+mn+");",v==="gallery"&&j<2&&(F+="c*=1.-.925*feature;"),F+="col=mix(col,c*.956+vec3(.002,.002,.001)+.003*pow(1.-s.x,4.),clamp(mask,0.,1.));}"}const J=new V.ShaderMaterial({uniforms:I,side:V.DoubleSide,vertexShader:"varying vec2 st;varying vec3 coord;void main(){coord=position;st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
    varying vec2 st;varying vec3 coord;uniform sampler2D plate;uniform float time,flip,brightness,feature;uniform vec4 liveA,liveB;
    `+O+`
    void main(){
     vec3 col=texture2D(plate,st).rgb;
     vec2 pixel=vec2(st.x,1.-st.y)*vec2(1672.,941.);
     `+F+`
     gl_FragColor=vec4(col*brightness,1.);
     #include <colorspace_fragment>
    }`});return J.onBeforeRender=()=>{N.forEach(([j],At)=>{I.liveA.value.setComponent(At,+Kt[j].has),(v==="gallery"||v==="draft")&&I.liveB.value.setComponent(At,+Kt[j+(v==="draft"?1:3)].has)})},J}function xi(v,N,I,O){const F=he(v,N,I,O),J=he(F);nt(F,Qn,0,0,-.112,2.058,.195,2),Mn(F,In,0,0,-.056,1.028,.046);const j=new V.Shape;j.absarc(0,0,1.03,0,oi,!1);for(let At=0;At<5;At++){const ft=At*oi/5,pe=new V.Path;pe.absarc(.626*Math.sin(ft),.626*Math.cos(ft),.261,0,oi,!0),j.holes.push(pe),Mn(J,Yt,.626*Math.sin(ft),.626*Math.cos(ft),.076,.26,.016),nt(J,Yt,.93*Math.sin(ft),.93*Math.cos(ft),.085,.04,.028,2)}It(J,new V.ExtrudeGeometry(j,{depth:.058,bevelThickness:.027,bevelSize:.024,bevelSegments:3,curveSegments:32}),ot),Mn(J,ot,0,0,.068,1.026,.03),Mn(J,Yt,0,0,.083,.962,.011),nt(J,Yt,0,0,.107,.62,.12,2),nt(J,ot,0,0,.14,.461,.17,2),ce(J,rn,Yt,0,0,.2,.28,.28,.19),Jn.push({g:J,v:-.29})}function an(v){const{normal:N,position:I}=v.attributes,O=[],F=new Map;for(let J=0;J<I.count;J++){const j=[I.getX(J),I.getY(J),I.getZ(J)].map(ft=>Math.round(ft*1e4)).join("/");F.has(j)||F.set(j,gi());const At=F.get(j);At.add(gi().fromBufferAttribute(N,J)),O.push(At)}for(let J=0;J<N.count;J++){const j=O[J].normalize();N.setXYZ(J,j.x,j.y,j.z)}}const jn=[],kn=be(15427611,.49,.233),un=be(2132355,.48,.21),$n=be(463641,.33,.105);function on(v,N,I,O,F,J){const j=he(v,N,I,O),At=jn.length;let ft=he(j,0,.39,0);const pe=new V.ExtrudeGeometry(ai(1.51,1.11,.47),{depth:.68,bevelSize:.142,bevelThickness:.25,curveSegments:12,bevelSegments:8});an(pe),pe.center(),It(ft,pe,J);const ze=new V.ExtrudeGeometry(ai(1.32,.853,.372),{depth:.09,bevelSize:.075,bevelThickness:.12,curveSegments:16,bevelSegments:7});an(ze),ze.center(),It(ft,ze,Yt,0,-.021,.486).scale.set(1.046,1.083,1),It(ft,ze,$n,0,-.021,.56),nt(ft,Yt,0,.695,0,.29,.14),nt(ft,ot,0,.856,0,.077,.205),ce(ft,rn,Bn,0,.98,0,.207,.21,.207),we(ft,bi,0,.989,.11,.847,.847,.84);const fi=he(ft,0,-.013,.738),_n=[],Ei=he(ft,0,-.013,.744);Ei.visible=!1;for(let en of[-1,1]){const as=en*.304;yn(Ei,[[as-.111,-.038,0],[as-.07,.026,0],[as,.061,0],[as+.07,.026,0],[as+.111,-.038,0]],.035,Bn),ce(fi,rn,Bn,en*.304,0,0,.174,.336,.045),we(fi,bi,en*.304,0,.04,.738,.738,.49),nt(ft,Yt,.903*en,.014,0,.558,.135,1),nt(ft,Ge,.968*en,.014,0,.433,.092,1),nt(ft,ot,1.012*en,.014,0,.245,.091,1);for(let nr=0;nr<4;nr++)nt(ft,Yt,en*.52,-.6,-.19+nr*.118,.061,.012);ce(j,rn,Yt,.574*en,-.539,0,.39,.39,.39);const Fn=he(j,.574*en,-.539,0);_n.push(Fn),ce(Fn,rn,Ge,.163*en,-.199,.185,.284,.39,.364,-.35,0,en*.54),ce(Fn,rn,J,.218*en,-.282,.385,.327,.326,.315)}nt(j,Qn,0,-.239,0,.779,.3),ce(j,rn,J,0,-.736,0,1.213,1.059,1.01),nt(j,Yt,0,-1.14,0,.863,.146),nt(j,ot,0,-1.234,0,.66,.063),nt(j,Bn,0,-1.266,0,.542,.058),we(j,bi,0,-1.375,0,1.57,1.18,.41);const mn=he(j,0,-.68,.51);for(let en=-1;en<2;en++)Mt(mn,Ge,en*.12,0,0,.048,.134+.104*(1-Math.abs(en)),.057);return j.scale.setScalar(F),jn.push({c:j,head:ft,eyes:fi,happy:Ei,arms:_n,k:At,y:I,attention:0}),j}_t.position.z=-17;const qn=-2.15,ks=Math.PI/2,Ln=be(16757539,.45,.24),Qe=be(545872,.48,.24),ve=be(12462103,.35,.24),ti=Fe(16759891),qi=Fe(7929837);function ln(v,N=16777215){return new V.MeshBasicMaterial({map:es[v],color:N})}function Vn(v,N,I,O,F,J,j,At,ft=[0,0,1,1]){const pe=new V.ShapeGeometry(ai(F,J,j),10),ze=pe.attributes;for(let Nn=0;Nn<ze.position.count;Nn++)ze.uv.setXY(Nn,ft[0]+(.5+ze.position.getX(Nn)/F)*ft[2],1-ft[1]-(.5-ze.position.getY(Nn)/J)*ft[3]);return It(v,pe,At,N,I,O)}function re(v,N,I,O,F,J,j,At,ft){const pe=new V.ExtrudeGeometry(ai(F-.09,J-.09,At-.045),{depth:j-.084,bevelThickness:.042,bevelSize:.045,bevelSegments:3,curveSegments:7});return pe.center(),It(v,pe,ft,N,I,O)}function is(v,N,I,O,F,J,j,At,ft){const pe=ai(F,J,j).getPoints(11).map(ze=>gi(ze.x,ze.y,0));return pe.pop(),It(v,new V.TubeGeometry(new V.CatmullRomCurve3(pe,!0),108,At,7,!0),ft,N,I,O)}function wi(v,N,I,O,F,J,j=.24){re(v,0,0,-.44,N+.52,I+.55,.85,j+.16,O),re(v,0,0,-.04,N+.29,I+.3,.17,j+.11,Yt),re(v,0,0,.039,N+.19,I+.2,.1,j+.084,$n),is(v,0,0,.051,N+.267,I+.266,j+.104,.04,ot),Vn(v,0,0,.093,N,I,j,F,J);for(let At of[-1,1])for(let ft of[-1,1])nt(v,ot,(N*.5+.118)*At,(I*.5+.118)*ft,.013,.073,.03,2),ce(v,Wn,Yt,(N*.5+.118)*At,(I*.5+.118)*ft,.03,.051,.011,.005,0,0,.7*At)}const Yi=document.createElement("canvas");Yi.width=4096,Yi.height=512;const _i=Yi.getContext("2d");_i.scale(4096/64,512/8),_i.translate(12,11.75),_i.fillStyle="#b5a294",_i.fillRect(-12,-11.75,64,8);function Ye(v,N,I,O,F="32,12,5",J=.92){_i.save(),_i.translate(v,N),_i.scale(I,O);const j=_i.createRadialGradient(0,0,0,0,0,1);for(let[At,ft]of[[0,1],[.46,.87],[.75,.33],[1,0]])j.addColorStop(At,"rgba("+F+","+J*ft+")");_i.fillStyle=j,_i.fillRect(-1,-1,2,2),_i.restore()}for(let v of[-2,2,6,12,19,23,28,34,40])Ye(v,-6.8,4.9,4.7,"255,239,192",.91);const hi=new V.CanvasTexture(Yi);hi.colorSpace=V.SRGBColorSpace;const Oi=es.timber;Oi.wrapS=Oi.wrapT=V.RepeatWrapping,Oi.repeat.set(5,1);const Ri=new V.MeshStandardMaterial({map:Oi,roughness:.564,metalness:.072,color:10974808}),Ds=It(_t,new V.PlaneGeometry(64,8),Ri,20,qn,-7.75);Ds.rotation.x=-ks,Ri.aoMap=hi,Ri.aoMapIntensity=1,Ri.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <aomap_fragment>","reflectedLight.indirectDiffuse *= texture2D(aoMap,vAoMapUv).rgb;").replace("#include <opaque_fragment>",`outgoingLight*=pow(texture2D(aoMap,vAoMapUv).rgb,vec3(.66));
#include <opaque_fragment>`)},ce(_t,Wn,En,20,-2.43,-7.75,64,.55,8);const ui=Ri.clone();ui.aoMap=null,ce(_t,Wn,ui,20,-2.448,-3.75,64,.55,.055);for(let v of[-2.2,-2.55,-2.59])nt(_t,ot,20,v,-3.71,.034,64,1);ce(_t,Wn,Qn,9,-5,-7.65,42,4.69,7.12);const Gt=es.shelves;Gt.wrapS=V.RepeatWrapping,Gt.repeat.set(1.58,1);const ee=ln("shelves",13022881);It(_t,new V.PlaneGeometry(58,13.5),ee,1.068,1.3,-14),ce(_t,Wn,Qn,4.06,8.23,10,51,.34,47);for(let v=-4;v<=20;v+=2)ce(_t,Wn,En,4.06,7.86,v,51,.44,.39);It(_t,new V.PlaneGeometry(58,13.5),ee,86.8,1.3,-14),ce(_t,Wn,Qe,0,-4.91,-14.2,70,7,.25);for(let v of[-1,1]){const N=It(_t,new V.PlaneGeometry(42,13.5),ee,v*8.44,1.3,20.62);N.rotation.y=-v*ks;for(let I=1;I<8;I++)ce(_t,Wn,En,v*8.18,1.49,I*4.78,.56,13,.32)}for(let v=2;v<12;v++){const N=35.7-v*4.55;ce(_t,Wn,En,N,1,-13.79,.37,14,.48);for(let I of[-.19,.19])nt(_t,ot,N+I,1,-13.45,.083,14);for(let I of[-1.48,5.42])Mt(_t,Yt,N,I,-13.39,.61,.85,.19),nt(_t,ot,N,I,-13.22,.195,.21,2);if(v%2===0)for(let I=0;I<3;I++)ci(_t,N+I*.34,5.4,-12.81,14+I*5,-.21)}for(let v of[-1.9,-1.52,4.96,5.44])nt(_t,In,4.15,v,-12.91,.19,51.42,1),nt(_t,ti,4.15,v+.18,-12.9,.032,51.42,1);for(let v of[-5.9,-3.2,4.681,5.29,6.1,10.27,13.3,16.79,20,23.91,26,28.4,30.32]){const N=(v>=19?4.35:v>3&&v<5?3.54:2.27)+qe()*1.89,I=-10.73+qe()*2.03,O=.13+qe()*.22;St(_t,v,N,I,O),O>.225&&(It(_t,new V.CylinderGeometry(.11,.74,.45,32),Qe,v,N+.31,I),Mn(_t,ot,v,N+.083,I,.74,.044,1),Mn(_t,ti,v,N+.09,I,.693,.012,1))}for(let[v,N]of[[-3.8,-6.3],[5.92,-7.85],[16.64,-7.2],[23.692,-10.57],[30.74,-10.41]])for(let I=0;I<3;I++)ci(_t,v+I*.22,5.65,N+qe()*.39,15+Math.floor(qe()*15),qe()-.5);const ye=[[-9,-8],[-3.6,-7.45],[-1.5,-5.89],[1.3,-5.03],[3.38,-5.54],[5.6,-5.07],[9,-5.31],[15,-5.5],[17.4,-6.72],[19,-5.28],[21,-5.1],[23,-5.58],[25.17,-6.42],[28.13,-5.7],[29.55,-6.289],[29.73,-7.31]],qt=[];for(let v of[-1,1]){let N=[[.07+v*.5,.196,-3.785],[.07+v*.5,.078,-4.23],[.58+v*.55,.06,-4.93]];for(let I of N)I[1]+=qn;yn(_t,N,.077,In),N.forEach(I=>I[1]+=.052),yn(_t,N,.031,ti)}for(let v of[0,.21]){const N=ye.map(([O,F])=>gi(O,qn+.018,F+v)),I=new V.CatmullRomCurve3(N);It(_t,new V.TubeGeometry(I,245,.064,8,!1),Yt),I.points.forEach(O=>O.y+=.044),It(_t,new V.TubeGeometry(I,245,.035,7,!1),ns);for(let O=0;O<8;O++)qt.push({path:I,i:O/8+v,light:we(_t,bi,0,0,0,.83,.51,.89)})}function De(v,N,I){const O=he(_t,v,qn,N);O.scale.setScalar(I),Ye(v,N,I*.94,I*.74),It(O,new V.CylinderGeometry(.52,.38,.82,32),Qe,0,.41,0),nt(O,ot,0,.82,0,1.09,.087),nt(O,Qn,0,.868,0,.98,.014),nt(O,Yt,0,.062,0,.84,.104);for(let F=0;F<18;F++){let J=F*2.4,j=1+qe()*.41-F*.052,At=.38+qe()*.22;const ft=1.41-j*.921,pe=.69*Math.sin(ft)+.06;ce(O,li,ps[F%3],Math.sin(J)*pe,.847+.659*Math.cos(ft),Math.cos(J)*pe,At+.08,1.48,1.15,ft,J,0)}}for(let v of[[-4,-7,1.75],[-2.58,-8.01,.88],[5.43,-9.7,1.7],[16.28,-8.61,.81],[23.805,-11.19,1.016],[29.87,-10.64,.674]])De(...v);const ue=be(12865826,.14,.54);ue.envMapIntensity=.36;function xe(v,N,I,O){const F=he(_t,v,qn,N);F.scale.setScalar(I),F.rotation.y=O>0?.21:Math.PI-.21,Ye(v,N,1.14*I,.97*I),nt(F,Yt,0,.088,0,1.23,.168),nt(F,ue,0,.21,0,1.18,.151),nt(F,ot,0,.3,0,.41,.17);for(let j of[-1,1])yn(F,[[0,.36,j*.084],[-.35,1.23,j*.084],[-.7,2.1,j*.084]],.061,Yt),yn(F,[[-.7,2.1,j*.09],[.12,2.78,j*.09],[.94,3.46,j*.09]],.046,ue);yn(F,[[.04,.16,0],[-.76,1.41,0],[-.8,2.21,0],[.84,3.62,0],[1.41,3.46,0]],.033,Qn);for(let j of[[0,.36],[-.7,2.1],[.94,3.46]])nt(F,ot,...j,0,.292,.42,2),nt(F,ke,...j,0,.145,.471,2);const J=he(F,1.27,3.17,0);J.rotation.z=.54,nt(J,ue,0,.32,0,.48,.57),It(J,new V.CylinderGeometry(.275,.766,.63,64),ue,0,-.214,0),Mn(J,ot,0,-.535,0,.752,.029,1),nt(J,Bn,0,-.536,0,1.44,.041),we(J,bi,0,-.559,.04,3.4,3.4,.34)}xe(-3.72,-6.29,1.23,1),xe(17.09,-9.75,1.08,1);function Sn(v,N,I){const O=he(_t,v,qn,N);Ye(v,N,2.63,1.31),Mt(O,ke,0,.113,0,3.23,.182,1.31),Mt(O,ot,0,.197,0,3.17,.052,1.21);for(let F=-6;F<=6;F++)for(let J=0;J<4;J++)J===3&&Math.abs(F)<3||(Mt(O,F===6?I:J===0?Yt:Qn,F*.23,.286,J*.27-.42,.204,.149,.242),Mt(O,Ge,F*.23,.362,J*.27-.418,.052,.002,.018));return Mt(O,I,0,.283,.39,1.092,.143,.235),yn(O,[[0,.08,-.55],[.63,.082,-1.16],[.03,.06,-1.71],[.04,.05,-2.7]],.042,Qn),O}function xn(v,N,I,O,F){const J=he(v,N,I,O);J.scale.setScalar(F),nt(J,Yt,0,0,0,2.04,.245,2),nt(J,Ge,0,0,.123,1.849,.065,2),Mn(J,ot,0,0,.174,.928,.062);for(let At=0;At<=32;At++){const ft=-2.18+4.36*At/32;Mt(J,At>26?Xi:ke,.754*Math.sin(ft),.754*Math.cos(ft),.17,.022,At%4?.105:.192,.022,0,0,-ft)}const j=he(J,0,0,.203);return Mt(j,Xi,0,.257,0,.046,.819,.024),nt(J,Yt,0,0,.226,.188,.081,2),j}function vi(v,N,I){for(let O of[-1,1]){const F=(N*.5+.2)*O;for(let J=0;J<13;J++)nt(v,Qn,F,.115*(J-6),-.002,.048,.03,2),Mt(v,ot,F,.115*(J-6)-.025,.006,.047,.009,.018);for(let J of[-1,1])for(let j of[0,1]){const At=F-O*(.19+j*.206),ft=J*(I*.5+.215);nt(v,ot,At,ft,-.001,.085,.037,2),Mt(v,Yt,At,ft,.024,.064,.016,.007,0,0,J*O*.65)}}}const yi=he(_t,.52,1.25,-10.49),Pi=We("reel");wi(yi,6.02,3.386,Qe,Pi,void 0,.153),vi(yi,6.02,3.386);const ra=xn(yi,1.013,-2.537,-.315,.428);Mt(yi,Qe,1.718,-2.543,-.61,3.036,1.029,.482);for(let v=0;v<10;v++)nt(yi,Yt,1.683+.135*v,-2.49,-.343,.077,.114,2),Mt(yi,v===0?ti:ot,1.683+.135*v,-2.698,-.334,.037,.104,.08);for(let v of[-1,1])yn(yi,[[v*2.67,-1.74,-.77],[v*2.68,-2.58,-.882],[v*2.03,-3.28,-1.08],[v*.54,-3.56,-.872]],.048,Yt),nt(yi,ot,0,v*1.986,-.47,.07,5.82,1);nt(yi,Yt,0,-2.57,-.63,.52,1.56),Mt(_t,ke,.52,-2.04,-11.08,3.37,.19,1.43),nt(_t,ke,.52,-.705,-11.12,.643,2.59);for(let v=0;v<11;v++)nt(_t,ot,.52,-1.76+v*.145,-11.12,.663,.029);const ms=he(yi,-2.077,-2.586,-.095);ms.scale.setScalar(.42),Mt(ms,Qe,0,-.315,-.59,4.91,2.623,.636),Mt(ms,ot,0,-1.54,-.5,5.08,.179,.79);for(const v of[-1,1])xi(ms,v*1.168,0,0),nt(ms,ke,v*1.473,-1.763,-.51,.469,.401);for(let v=-2;v<=2;v++)nt(yi,v===0?qi:ot,v*.126,-1.865,.01,.061,.064,2);function Bi(v,N,I,O,F,J){const j=on(_t,v,N,I,O,F);return j.rotation.y=J,Ye(v,I,1.5*O,1.2*O),nt(_t,ke,v,-2.026,I,1.64*O,.238),nt(_t,ot,v,-1.922,I,1.66*O,.065),nt(_t,F,v,-1.832,I,1.475*O,.14),Mn(_t,ti,v,-1.753,I,.655*O,.029,1),j}const Cs=Bi(-1.03,-.71,-7.01,.76,kn,.51),Vs=Bi(1.04,-.475,-8.54,.867,Ln,-.05),gr=Bi(4.105,-.729,-7.06,.765,un,-.63);for(let v of[Cs,Vs,gr])for(let N of[-1,1])nt(v,Yt,N*.53,-.89,.492,.174,.36,1),ce(v,rn,ot,N*.42,-.858,.51,.168,.21,.222);const Ai=he(_t,1.19,qn,-6.14);Ye(1.19,-6.14,2.34,1.47);for(const[v,N,I,O]of[[ke,.1,2.66,.19],[ot,.222,2.71,.077],[En,.344,2.56,.19],[ot,.444,2.59,.054],[Xn,.51,2.46,.085]])nt(Ai,v,0,N,0,I,O);for(let v=0;v<50;v++)nt(Ai,v%5?Yt:ti,1.279*Math.cos(oi*v/50),.338,1.279*Math.sin(oi*v/50),.04,v%5?.067:.132);It(Ai,new V.CylinderGeometry(.198,.341,.79,16),Ge,.05,.943,-.16),It(Ai,new V.ConeGeometry(.367,.459,16),Xi,.05,1.57,-.16);const Rs=he(Ai,.05,1.304,.119);for(let v=0;v<4;v++){const N=he(Rs);N.rotation.z=v*ks,Mt(N,Yt,0,.34,0,.042,.64,.037),Mt(N,Ge,.064,.46,0,.113,.36,.026);for(let I=0;I<6;I++)ce(N,Wn,En,.071,.3+I*.06,.018,.11,.012,.01)}nt(Rs,ot,0,0,.038,.158,.158,2);for(let v of[-1.05,-.04,.55,2.96,3.65,4.36]){let N=Math.cos(v)*.91,I=Math.sin(v)*.91;nt(Ai,Yt,N,.68,I,.061,.28);for(let O=0;O<3;O++)It(Ai,new V.ConeGeometry(.198-.031*O,.4,9),O%2?Xn:An,N,.84+.103*O,I)}nt(Ai,Ge,.52,.932,.537,.03,.757),Mt(Ai,ve,.664,1.246,.537,.27,.132,.04),nt(Ai,Qn,.461,.556,.568,.195,.01);const gs=he(Ai,-.38,.629,.724);ce(gs,rn,Ge,0,0,0,.148,.148,.148);const Hs=he(Ai,-.38,.557,.724);ce(Hs,rn,Qn,0,0,0,.132,.006,.114);for(let v of[-1,1]){const N=he(_t,v<0?-1.51:4.34,-1.48,-5.98);N.rotation.y=v*-.46,N.rotation.x=-.67,re(N,0,0,-.12,1.42,1.07,.162,.106,v<0?En:Qe),Vn(N,0,0,-.019,1.29,.92,.062,v<0?ln("study"):ln("pressureScreen")),Ye(N.position.x,-5.98,1.52,.73)}const Js=Bi(5.713,-.541,-5.114,.731,kn,.281),Hn=he(Js,.73,-.68,.42);Hn.rotation.z=.19,nt(Hn,ke,0,.382,.4,.152,.762),nt(Hn,ot,0,.626,.398,.177,.147);for(let v of[.36,.47])Mn(Hn,ot,0,1.203,v,.533,.06);const Pr=It(Hn,new V.CircleGeometry(.517,48),new V.MeshPhysicalMaterial({color:10939134,roughness:.065,metalness:.31,transparent:!0,opacity:.32}),0,1.2,.41);yn(Hn,[[.04,1.61,.47],[-.19,1.57,.47],[-.35,1.45,.47]],.012,Bn);const Ps=We("gallery"),Qs=he(_t,13.078,qn,-5.915);nt(Qs,Yt,0,.09,0,.722,.176),nt(Qs,ot,0,.182,0,.69,.061);const ei=he(Qs,0,.234,0);for(let v=0;v<3;v++)Mt(ei,[un,Ln,kn][v],0,.127+v*.258,0,.466,.244,.417),Mt(ei,Ge,0,.127+v*.258,.003,.075,.25,.428),Mt(ei,Ge,0,.127+v*.258,.003,.47,.251,.058),Mt(ei,[un,Ln,kn][v],0,.21+v*.258,0,.483,.063,.435);for(let v=0;v<4;v++){const N=v*Math.PI*.5+Math.PI/4,I=Math.cos(N),O=Math.sin(N);yn(ei,[[.288*I,.756,.288*O],[.211*I,1.082,.211*O],[.071*I,1.4,.071*O]],.0115,Ge)}const Ir=be(13912873,.18,.45);ce(ei,new V.SphereGeometry(.5,40,32),Ir,0,1.85,0,.83,.967,.83);for(let v=0;v<10;v++){const N=v*oi/10,I=Array.from({length:17},(O,F)=>{const J=F*Math.PI/16,j=.416*Math.sin(J);return[j*Math.cos(N),1.85+.484*Math.cos(J),j*Math.sin(N)]});yn(ei,I,.0067,ot)}ce(ei,rn,ot,0,2.336,0,.092,.042,.092),nt(ei,ot,0,1.392,0,.169,.105),Mn(ei,ot,0,1.86,0,.415,.009,1),Mn(ei,Ge,0,1.915,0,.406,.017,1);for(let v=0;v<3;v++){const N=8.45+v*3.39,I=[kn,Ge,Qe][v],O=he(_t,N,.716,-7.32);Ye(N,-7.61,2.43,2.31);const[,F,J,j,At]=Oe.gallery[v];for(let ft of[-1,1]){for(let pe=0;pe<9;pe++)Mt(O,Yt,ft*1.479,.62+pe*.083,-1.025,.02,.036,.62);for(let pe of[-1.66,1.683])nt(O,ot,ft*1.484,pe,-.9,.096,.034,1)}wi(O,2.167,3.595,I,Ps,[(F+2)/1672,(J+2)/941,(j-4)/1672,(At-4)/941],.321),re(O,0,-.17,-.97,2.95,4.952,1.19,.412,I),is(O,0,-.166,-.332,2.837,4.844,.373,.037,ot),Mt(O,ke,0,-2.666,-.38,3.06,.398,2.44),Mt(O,ot,0,-2.435,-.39,2.92,.102,2.34),Mt(O,I,0,-2.272,-.36,2.887,.269,2.28),Mt(O,Yt,0,-2.106,.371,2.863,.103,1.07);for(let ft of[-1,1]){nt(O,ke,ft*1.246,-2.055,.796,.069,.035);for(let ze=0;ze<6;ze++)Mt(O,Qn,ft*(.69+ze*.074),-2.046,.38,.03,.037,.593);const pe=he(O,ft*.286,-2.056,.505);nt(pe,ot,0,0,0,.48,.144),nt(pe,Qn,0,.069,0,.408,.065),nt(pe,ft===1?ve:Ge,0,.13,0,.351,.126),Rr.push({stand:pe,id:v,lift:ft})}for(let ft=-3;ft<=3;ft++)nt(O,Math.abs(ft)%2?Yt:ti,ft*.151,2.138,-.336,.068,.099,2);nt(O,Yt,0,2.5,-.855,.284,.516),nt(O,ot,0,2.536,-.855,.419,.1),ce(O,rn,Bn,0,2.771,-.855,.237,.27,.237),we(O,bi,0,2.779,-.71,1.38,1.38,.77)}const ss=he(_t,20.02,.972,-8.83);Ye(20.02,-9.04,4.72,2.1);const js=We("decoder");wi(ss,6.415,3.61,Yt,js,void 0,.101);for(let v of[-1,1])nt(ss,Qe,v*2.79,-2.44,-.533,.285,1.28),nt(ss,ot,v*2.79,-2.835,-.533,.493,.14),nt(ss,ke,v*2.79,-3.009,-.533,.77,.217);vi(ss,6.415,3.61);const Lr=xn(ss,2.225,-2.536,-.119,.398);nt(ss,Yt,2.215,-2.633,-.411,.397,.957);for(let v of[-1,1])yn(ss,[[v*2.176,-1.84,-.82],[v*2.08,-2.48,-.922],[v*1.66,-2.763,-.765],[v*.31,-3.09,.031]],.059,Yt);Sn(20.43,-6.393,kn),Bi(18.31,-1.11,-6.94,.424,Ln,.47);const L=he(_t,19.1,-1.805,-7.692);Mt(L,Yt,0,0,0,.18,.098,.099),Mt(L,Bn,0,0,.052,.112,.032,.023),nt(_t,ot,20.748,-1.805,-7.692,.047,3.56,1);const Q=Array.from({length:17},(v,N)=>.18+.67*(Math.sin(N*.59)*.23+N*.047));for(let v=0;v<17;v++){const N=19.1+v*.206,I=Q[v];Mt(_t,ke,N,-2.035,-7.858,.197,.216,.33),Mt(_t,[Qe,Ge,kn,Ln][Math.floor(v/5)],N,-1.924+I*.5,-7.858,.143,I,.14),Mt(_t,ti,N,-1.917+I,-7.858,.146,.03,.14)}const dt=he(_t,27.36,1.063,-9.26);Ye(27.36,-8.88,3.68,1.92,"49,28,16",.7);const yt=We("draft");wi(dt,6.18,3.476,Qe,yt,void 0,.125),vi(dt,6.18,3.476),is(dt,0,0,-.04,6.57,3.858,.29,.026,ot),Mt(dt,Qe,0,-2.717,-.33,6.65,.927,1.748),Mt(dt,Yt,0,-3.074,-.29,6.74,.229,1.893),Mt(dt,ot,0,-2.179,-.33,6.607,.096,1.57);for(const v of[-1,1]){nt(dt,Yt,v*3.44,-.079,-.304,.262,4.38);for(const N of[-1.99,-1.787,1.676,1.881])nt(dt,ot,v*3.44,N,-.304,.325,.078);for(let N=0;N<29;N++)nt(dt,N%4?In:ot,v*3.44,-1.56+N*.11,-.304,.279,.021);ce(dt,rn,ot,v*3.44,2.171,-.304,.308,.308,.308)}const jt=[];for(let v=0;v<2;v++){const N=he(dt,0,v?2.12:-2.083,-.086);jt.push(N),nt(N,ot,0,0,0,.21,6.79,1);for(let I=-14;I<=14;I++)nt(N,I%5?ke:Yt,I*.223,0,0,.218,I%5?.025:.109,1),Mt(N,Ge,I*.223,.011,.109,.04,.054,.01)}for(let v=0;v<5;v++){let N=(v-2)*.51;nt(dt,ot,N,-2.67,.513,.413,.132,2),nt(dt,[kn,un,Ge,Ln,Xi][v],N,-2.67,.611,.327,.119,2)}for(let v=0;v<20;v++){let N=v<10?-3.04+v*.167:1.53+(v-10)*.167;Mt(dt,ke,N,-2.639,.568,.123,.438,.062),Mt(dt,v%5?ot:ti,N,-2.636,.609,.057,.337,.019)}const Be=he(dt,-2.3,-3.21,1.665);nt(Be,Yt,0,.071,0,1.667,.131),nt(Be,ot,0,.153,0,1.593,.044),ce(Be,rn,Xn,0,.194,0,1.544,.287,1.544);for(let v=0;v<3;v++){const N=he(Be,[0,-.36,.36][v],.26,[0,.23,.28][v]);N.scale.setScalar([1,.67,.72][v]),nt(N,Ge,0,.277,0,.218,.53),ce(N,rn,[ve,Ln,un][v],0,.556,0,.609,.399,.609);for(let I=0;I<5;I++)ce(N,rn,Ge,.211*Math.sin(I*1.257),.692,.211*Math.cos(I*1.257),.075,.049,.075);Mn(N,ot,0,.324,0,.111,.023,1)}for(let v=0;v<16;v++)ce(Be,li,ps[v%3],.53*Math.cos(v*2.4),.386,.53*Math.sin(v*2.4),.241,.557,.312,.64,v*2.4,.1);const Dn=he(dt,2.144,-3.213,1.57);for(let v=0;v<4;v++){const N=he(Dn,[0,.392,-.392,.02][v],[.196,.196,.196,.592][v],v%2?.043:0);N.rotation.y=v*.07,Mt(N,[un,Xi,Ln,ve][v],0,0,0,.393,.38,.427);for(let I=0;I<=v;I++)nt(N,Ge,(I%2-.5)*.14,(Math.floor(I*.5)-.5)*.14,.218,.068,.018,2)}const bn=he(_t,30.752,qn,-7.326);bn.rotation.y=-.211,Ye(30.752,-7.326,1.34,.87),Mt(bn,Yt,0,.055,0,1.15,.11,.818),Mt(bn,ot,0,.11,0,1.151,.036,.82),Mt(bn,ke,0,.135,0,1.104,.033,.789);for(let v of[-1,1])Mt(bn,En,.559*v,.154,0,.034,.09,.812),Mt(bn,En,0,.154,.39*v,1.126,.092,.031);for(let v=0;v<6;v++){const N=(v%3-1)*.348,I=v<3?-.178:.178;if(v===2)continue;const O=[un,Ge,ve,Ln,kn,un][v];Mt(bn,O,N,.204,I,.321,.105,.327);const F=v===1?Yt:Ge;ce(bn,rn,F,N+.018,.257,I,.096,.014,.128);for(let J=-1;J<=1;J++)nt(bn,F,N-.054+J*J*.025,.26,I+J*.079,.051,.011)}for(const v of[-1,1])nt(bn,ot,.529*v,.21,-.363,.031,.015);function Ii(v,N){for(const I of[-1,1])Mt(v,ot,.707*I,.138,0,.015,.008,.864),Mt(v,ot,0,.138,I*.429,1.416,.008,.016),nt(v,ot,.653*I,.139,.38,.041,.01),nt(v,ot,.653*I,.139,-.38,.041,.01);for(let I=-2;I<=2;I++)for(let O=-1;O<=1;O++){const F=(N?I*I+O*O:Math.abs(I-O))%3===0;Mt(v,F?Ge:ot,.147*I,.139,.147*O,.126,.011,.126),F||Mt(v,Xi,.147*I,.146,.147*O,.102,.005,.102)}Mt(v,Qe,.448,.118,.556,.145,.018,.422),Mt(v,ot,.448,.133,.693,.145,.012,.035)}const Cn=he(_t,17.145,qn,-6.747);Cn.rotation.y=-.248,Ye(17.145,-6.747,1.09,.635),Mt(Cn,Yt,0,.089,0,1.168,.155,.441),Mt(Cn,Qe,0,.168,0,1.142,.089,.401);for(let v of[-1,1])nt(Cn,ot,v*.534,.739,0,.062,1.148),nt(Cn,Qe,v*.534,.297,0,.129,.206),ce(Cn,rn,ot,v*.534,1.361,0,.131,.131,.131);nt(Cn,ot,0,1.32,0,.052,1.068,1);const Li=[];for(let v=0;v<4;v++){const N=.468+.229*v;nt(Cn,Yt,0,N,0,.043,1.042,1);const I=[Ln,un,kn,Ge][v];for(let O=0;O<6;O++){const F=-.447+.122*O+(O>v+1?.282:0);if(O===v+1){const J=he(Cn,F,N,0);ce(J,rn,I,0,0,0,.116,.184,.184),Li.push({bead:J,x:F,row:v})}else ce(Cn,rn,I,F,N,0,.116,.184,.184)}}function Zi(v,N,I){Ye(v,N,1.74,1.26);for(let O=0;O<I;O++){const F=he(_t,v,qn+.143+.277*O,N);F.rotation.y=.46*qe()-.21;const J=[Qe,Yt,Xi,ke][O%4];Mt(F,Ge,0,0,0,1.55,.203,1.049);for(let j of[-1,1])Mt(F,J,0,j*.116,0,1.628,.033,1.104);Mt(F,J,0,0,.519,1.626,.252,.159);for(let j of[-.666,-.59,.59,.666])Mt(F,ot,j,0,.608,.038,.237,.014);Mt(F,ot,0,0,.61,.565,.068,.009),O===I-1&&Ii(F,v>20)}}Zi(-2.95,-5.28,4),Zi(16.012,-6.28,3),Zi(23.734,-6.19,2);function xs(v,N){const I=he(_t,v,0,N);Ye(v,N,1.63,1.26);for(let O=-1;O<=1;O++){const F=1.4+Math.cos(O*2.3)*.592;nt(I,In,O*.43,0,0,.219,6.1);for(let J=-1;J<3;J++)nt(I,ot,O*.43,J*1.174,0,.3,.132);nt(I,Qe,O*.43,-1.39,.012,.419,1.5),nt(I,ot,O*.43,-.64,.012,.442,.11),St(I,O*.43,F,.58,.101)}Zt(I,-.24,.312,.346,.672),Zt(I,.467,-.508,.371,.416,1)}xs(-4.86,-10.77),xs(5.54,-11.386),xs(16.073,-10.78),xs(23.89,-10.17);const _s=he(_t,35.27,qn,-7.06);_s.rotation.y=.14,Ye(35.28,-7.06,4.38,2.48);const Xa=new V.MeshStandardMaterial({map:es.study,roughness:.87,color:14404536});for(let v of[-1,1]){const N=v*1.265;Mt(_s,Xi,N,.041,0,2.604,.082,3.329),Mt(_s,Ge,N,.169,0,2.509,.182,3.141);for(let F=0;F<4;F++)Mt(_s,Ge,N,.091+F*.041,0,2.535-.01*qe(),.032,3.204-.041*qe());const I=new V.PlaneGeometry(2.52,3.169,44,2),O=I.attributes;for(let F=0;F<O.position.count;F++){let J=O.uv.getX(F),j=O.uv.getY(F),At=v===1?J:1-J;O.uv.setX(F,(v===1?.5:0)+J*.5),O.position.setZ(F,.226*(1-Math.exp(-At*14))-.201*At+.032*Math.sin(j*4+At*5))}I.computeVertexNormals(),It(_s,I,Xa,N,.275,0).rotation.x=-ks}const rs=he(_s,1.692,.574,.184);rs.rotation.set(-ks,0,-.449),nt(rs,ke,0,0,0,.14,2.294);for(let v=0;v<8;v++)nt(rs,ot,0,-.805-.039*v,0,.151,.017);It(rs,new V.CylinderGeometry(.074,.011,.237,20),ot,0,-1.242,0),nt(rs,ot,0,.916,0,.154,.064),Mt(rs,ot,.071,.835,.033,.054,.561,.048);const aa=new V.MeshStandardMaterial({color:16113338,roughness:.47});ce(_s,rn,aa,2.983,.199,1.06,.396,.396,.396),Ye(38.37,-6.43,.48,.39),Ye(38.36,-6.452,.221,.194,"18,9,3",.88);const Dr=Bi(38.389,-1.261,-7.476,.405,kn,-.118);let $s=0;function tr(v,N){const I=Math.min(.06,Math.max(0,v-$s));$s=v;const O=1-Math.exp(-I*11),F=botInput,J=F.hover>=0?F.hover:F.focus>=0?F.focus:F.selected,j=1-Ie(1.3,2.6,v-F.lookAt),At=v-F.at,ft=v-F.putt,pe=ft>=0&&ft<2.6,ze=1-(1-clamp(ft/.86))**1.68,Nn=ft>1.94;gs.position.set(Nn?-.38:-.38+.841*ze,.629-(Nn?.19*(1-Ie(1.94,2.32,ft)):.19*Ie(.79,.94,ft)),Nn?.724:.724-.156*ze),Hs.position.set(gs.position.x,.557,gs.position.z),Hs.visible=gs.position.y>.58;const fi=(_n,Ei,mn)=>Math.PI*clamp((_n-Ei)/mn);for(const _n of jn){const{head:Ei,eyes:mn,happy:en,arms:as,k:Fn,c:nr,y:Ao}=_n,Ya=J===Fn,Eo=J>=0&&J<3&&Fn<3&&!Ya,ca=pe&&Fn<3,os=ca?ft-.88-Fn*.118:F.signal===Fn?At:-1,To=os>=0&&os<1.5,ha=To?Ie(0,.23,os)*(1-Ie(.98,1.43,os)):0,Ql=To?Math.sin(fi(os,0,.49))**2+.24*Math.sin(fi(os,.49,.34))**2:0,jl=Eo?Math.sign(J-Fn)*.44:0,ua=Fn===5,Rh=ua?N<1?.675:.477:[.423,.566,.813,.5,.5][Fn],$l=clamp((F.x-Rh)*1.4+.5)-.5,Ph=.14*Math.sin(v*.78+Fn*1.58),Ih=ca&&os<0?(1-Fn)*.3+ze*.12:Ya?-.31*nr.rotation.y:Eo?jl:Ph+j*$l*.58;_n.attention+=((Ya?1:0)-_n.attention)*O;const Za=_n.attention;Ei.rotation.y+=(Ih-Ei.rotation.y)*O,Ei.rotation.x+=((ca&&os<0?.4:(F.y-.54)*.46*j-.12*Za)-Ei.rotation.x)*O,Ei.rotation.z=.064*Math.sin(v*.94+Fn)+Za*(Fn===2?.18:-.16)+ha*.1*Math.sin(os*12),nr.position.y=Ao+nr.scale.y*(.044*Math.sin(v*1.8+Fn)+.127*Za+.264*Ql),nr.rotation.z=.042*Math.sin(v*1.46+Fn)+ha*.096*Math.sin(os*7),mn.position.x+=($l*.16*j-mn.position.x)*O,mn.position.y+=((.48-F.y)*.128*j-.013-mn.position.y)*O,mn.scale.y=.12+.88*Math.min(1,Math.abs((v+Fn*1.85)%4.12-.37)*15),en.visible=ha>.73,mn.visible=!en.visible;for(let Xs=0;Xs<2;Xs++){const Lh=Xs*2-1,tc=ca||Fn===1||Xs===(Fn===2?0:1)?ha:0;as[Xs].rotation.z=Lh*(.12+.14*Math.sin(v*2+Fn+Xs)+Za*.26+tc*(1.12+.44*Math.sin(os*17+Xs))),as[Xs].rotation.x=.12*Math.cos(v*1.76+Fn+Xs)+tc*.59}}}const Di=hd({T:V,floor:_t,scene:ri,camera:pn,rig:Pn,display:On,screen:Wi,images:es,group:he,V:gi,geom:It,part:ce,rod:nt,box:Wn,bevel:Mt,bar:Je,sphere:rn,lit:be,glow:Fe,face:Vn,backdrop:We,trim:is,curve:yn,ring:Mn,casework:re,tex:bi,glowAt:we,illum:Ce,brass:ot,bronze:Yt,dark:Qn,ebony:ke,wood:En,cream:Ge,light:Bn,lacquer:kn,leaf:li,leaves:ps,vine:ci,tabletopY:qn,pool:Ye,ease:Ie}),er=Ce(_t,16749622,88,39.6,3.46,-11.73,13),oa=ri.children.find(v=>v.isDirectionalLight),zi=new V.DirectionalLight(16772051,2.35);_t.add(zi,zi.target),zi.position.set(31,21,-13.38),zi.target.position.set(17,0,-7.7),Object.assign(zi.shadow.camera,{left:-26,right:26,bottom:-11,top:11,near:1,far:62}),zi.shadow.camera.updateProjectionMatrix(),zi.shadow.mapSize.set(Math.min(4096,vn.capabilities.maxTextureSize),1024),zi.shadow.normalBias=.014,zi.shadow.bias=-18e-5,zi.shadow.radius=2,zi.castShadow=!0,vn.shadowMap.enabled=!0,vn.shadowMap.type=V.PCFShadowMap,vn.shadowMap.autoUpdate=!1;const Ur=Ce(_t,16765354,13,0,0,0,10),Xl=Ce(_t,16758392,19,0,0,0,12),ql=new V.BufferGeometry,Yl=[];for(let v=0;v<1770;v++)Yl.push(qe()*57-8,qe()*7-2,-qe()*9-3);ql.setAttribute("position",new V.Float32BufferAttribute(Yl,3));const la=new V.Points(ql,new V.PointsMaterial({size:.012,color:16768916,transparent:!0,opacity:.52,depthWrite:!1,blending:V.AdditiveBlending}));_t.add(la),Ht();const wo=gi();_t.updateMatrixWorld(!0),_t.traverse(v=>{v.isMesh&&v!==Wi&&(v.updateMatrix(),v.matrixAutoUpdate=!1),!(!v.isMesh||!v.material.isMeshStandardMaterial)&&(v.receiveShadow=!0,v.getWorldPosition(wo),v.castShadow=v!==Ds&&v.parent!==_t&&!v.parent.userData.structure&&wo.y<5.1)});let Zl=!1;function Kl(v){oa.visible=!v,v&&!Zl&&(vn.shadowMap.needsUpdate=!0,Zl=!0)}const Gs=[[0,1.18,.14,0,.13,-7.58],[2.49,2.945,-4.414,2.49,2.945,-10.49],[12.76,.814,-1.92,13.27,.621,-7.22],[11.84,.863,.216,11.84,.503,-7.22],[11.84,.863,.216,11.84,.503,-7.22],[22.06,1.128,-1.882,22.06,.531,-8.68],[25.325,.914,-2.966,25.325,.914,-9.26],[29.361,.92,-2.999,29.361,.92,-9.26],[37.18,4.14,-4.255,37.12,qn+.4,-7.12],[38.81,1.73,3.52,38.81,.385,-11.3]],Jl=[[-.745,.62,-.71,-.625,.326,.066],[-.38,.156,1.55,.56,.02,.57],[.24,.245,-.14,.24,.01,.17],[-.41,.39,-.61,0,0,0],[-.22,-.074,.268,.18,-.522,-.16],[.08,.297,.61,.25,-.737,.09],[0,.27,1.224,0,.023,0],[-.065,.285,.78,.25,-.451,-.265],[.276,.568,-.54,.247,-.135,.25]],ki=gi(),Ki=gi(),Ws=new V.Color(16766122);function qa(v,N,I=!1){const O=v<1.47,F=N*.001,J=Math.max(0,Math.min(8,Math.floor(v-3))),j=Ie(.005,.995,v-3-J),At=Math.sin(j*Math.PI),ft=At*At,pe=Gs[J].map((mn,en)=>mn+(Gs[J+1][en]-mn)*j+Jl[J][en]*ft);Ki.set(...pe.slice(0,3)),ki.set(...pe.slice(3)),Pn.position.set(0,0,0),Pn.quaternion.identity(),Pn.updateMatrixWorld(),pn.position.copy(Ki),pn.position.z-=17,pn.lookAt(ki.x,ki.y,ki.z-17),pn.rotateZ(.012*ft*Math.cos(j*Math.PI)*(J%2?1:-1)),tr(F,v);for(const{bead:mn,x:en,row:as}of Li)mn.position.x=en+.274*Ie(7.29+as*.073,7.58+as*.073,v);for(const{stand:mn,id:en,lift:as}of Rr)mn.position.y=-2.056-.069*Math.max(0,1-Math.abs(v-6.14-en*.078)*12)*(as===1?1:0);for(const mn of Jn)mn.g.rotation.z=F*mn.v+v*.94;dt.visible=!O;const ze=Ie(4.395,4.955,v)*(1-Ie(5.106,5.591,v));ei.position.y=.23+ze*(1.027+.12*Math.sin(F*1.672)),ei.rotation.y=.184*Math.sin(F)+ze*.41,ei.scale.setScalar(.26+ze*.689),Ps.uniforms.flip.value=v-6,Ps.uniforms.feature.value=ze,Pi.uniforms.brightness.value=.188+.812*Ie(3.1,3.77,v)*(1-Ie(4.28,5.152,v)),yi.position.y=1.25+1.803*Ie(3.14,3.86,v),yt.uniforms.flip.value=v-9+.067;for(const mn of jt)mn.rotation.x=-Ie(9.07,9.67,v)*15.7;const Nn=Kt[6].node.currentTime,fi=[0,4.3,8.7,13.2,17.6],_n=Nn<4.3?0:Nn<8.7?1:Nn<13.2?2:3,Ei=(Nn-fi[_n])/(fi[_n+1]-fi[_n]);ra.rotation.z=.99*Math.sin(F*1.34)-.363,Lr.rotation.z=1.76-3.52*Ei,L.position.x=19.1+3.296*(_n%2?1-Ei:Ei),js.uniforms.brightness.value=.19+.81*Ie(7.15,7.72,v)*(1-Ie(8.27,8.88,v)),yt.uniforms.brightness.value=.16+.84*Ie(8.12,8.74,v)*(1-Ie(10.19,10.79,v)),Ps.uniforms.brightness.value=.155+.845*Ie(4.14,4.75,v)*(1-Ie(7.28,7.855,v)),Rs.rotation.z=F*.776+.46*v;for(let mn of qt)mn.light.position.copy(mn.path.getPointAt((mn.i+F*.056+v*.043)%1));la.material.opacity=.27*Ie(1.4,2.6,v)*(1-Ie(10.02,10.67,v)),la.position.y=.132*Math.sin(F*.43),la.position.x=.24*Math.cos(F*.26),Di.update(O,v,F),O?(Di.opening(v),pn.position.x+=.039*Math.sin(F*.58)*(1-Ie(.01,.39,v))):v>11.6&&(pn.position.x+=.053*Math.sin(F*.5)*Ie(11.6,12,v)),Ur.intensity=13-6*Ie(10.53,11,v),Ur.position.set(ki.x-1.72,2.73,-5.34),Xl.position.set(ki.x+1.65,1.67,-9.66),O&&(Ur.position.set(32,3,-6),Xl.position.set(40,2.4,-9),Ur.intensity=9),zi.color.setHex(O?16773598:16771278).lerp(Ws,Ie(10.15,11,v)),er.intensity=O?16:48,er.color.setHex(O?11259903:16748598),_t.visible=!0,I||(Kl(!0),vn.render(ri,pn))}return{floor:_t,frames:qa,playMovies:Ae,pause:He,clips:Kt,activate:Kl,dock:Di.dock}}(()=>{const V=window.WebGL2RenderingContext&&typeof Ch<"u"?Ch:null;if(!V){window.studioCamera={failed:!0,wakeCam(){ticking&&requestAnimationFrame(refresh)},draw(){}},playScene();return}const ri=$("#lens");let es=()=>{},pn,Pn,vn,On,Wi,It,ai,be,Fe,Tt,we,Ce,Ie,Ks,oi,gi=-1,Fi=!1,qe=!1,he=!1;const _t=St=>{const Zt=clamp(St);return Zt*Zt*(3-2*Zt)},Jn=(St,Zt,se)=>_t((se-St)/(Zt-St));function Rr(St){return new V.Color(St)}const bi=1672,Wn=941,rn=918,Je=bi/Wn,Ee=(St,Zt,se,Lt=0,Kt=0,Ae=0)=>{const He=new V.Mesh(Zt,se);return He.position.set(Lt,Kt,Ae),St.add(He),He};function In(St,Zt,se){const Lt=-St/2,Kt=-Zt/2,Ae=new V.Shape;return Ae.moveTo(Lt+se,Kt),Ae.lineTo(Lt+St-se,Kt),Ae.quadraticCurveTo(Lt+St,Kt,Lt+St,Kt+se),Ae.lineTo(Lt+St,Kt+Zt-se),Ae.quadraticCurveTo(Lt+St,Kt+Zt,Lt+St-se,Kt+Zt),Ae.lineTo(Lt+se,Kt+Zt),Ae.quadraticCurveTo(Lt,Kt+Zt,Lt,Kt+Zt-se),Ae.lineTo(Lt,Kt+se),Ae.quadraticCurveTo(Lt,Kt,Lt+se,Kt),Ae}const ot=(St,Zt=.3,se=.42)=>new V.MeshStandardMaterial({color:St,metalness:Zt,roughness:Math.max(.272,se)}),Yt=St=>new V.MeshBasicMaterial({color:St});function ke(St,Zt,se,Lt,Kt,Ae,He=100){const Oe=new V.PointLight(Zt,se,He,1.55);return Oe.position.set(Lt,Kt,Ae),St.add(Oe),Oe}function Xi(){const St=document.createElement("canvas");St.width=St.height=128;const Zt=St.getContext("2d"),se=Zt.createRadialGradient(64,64,0,64,64,64);for(const[Lt,Kt]of[[0,"#ffffff"],[.08,"#fffddfb0"],[.22,"#ffe6a960"],[.55,"#ffd17a15"],[1,"#ffd18200"]])se.addColorStop(Lt,Kt);return Zt.fillStyle=se,Zt.fillRect(0,0,128,128),new V.CanvasTexture(St)}function Qn(St,Zt,se,Lt,Kt,Ae,He,Oe=1){const We=new V.Sprite(new V.SpriteMaterial({map:Zt,color:16757335,blending:V.AdditiveBlending,transparent:!0,depthWrite:!1,opacity:Oe}));return We.position.set(se,Lt,Kt),We.scale.set(Ae,He,1),St.add(We),We}function Ge(St){It=new V.Group,vn.add(It);const Zt=ot(11372123,.73,.28);be=Ee(It,new V.ExtrudeGeometry(In(4.2,8.42,.44),{depth:.16,curveSegments:12,bevelSegments:4,bevelThickness:.065,bevelSize:.065}),Zt,0,0,-.23),Ee(It,new V.ShapeGeometry(In(4.21,8.43,.45)),Yt(1117964),0,0,.002);const se=new V.ShapeGeometry(In(4,8.19,.38),18),Lt=se.attributes.uv,Kt=se.attributes.position;for(let He=0;He<Lt.count;He++)Lt.setXY(He,Kt.getX(He)/4+.5,Kt.getY(He)/8.19+.5);const Ae=new V.ShaderMaterial({uniforms:{entry:{value:null},aperture:{value:0},frameSize:{value:new V.Vector2},uImage:{value:St},live:{value:0},dark:{value:0},cut:{value:-1},shine:{value:0},time:{value:0}},vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:["varying vec2 coord;uniform sampler2D uImage,entry;uniform vec2 frameSize; uniform float aperture,cut,shine,time,dark,live;","void main(){vec2 d=coord-vec2(.5,.328);float r=length(d*vec2(1.,2.045));if(r<cut)discard;","vec3 col=texture2D(uImage,vec2(coord.x,.5+(coord.y-.5)*.985)).rgb;col=mix(col,pow(col,vec3(2.2)),live);","float v=fract(time*.53);float halo=exp(-abs(r-v*.24)*145.)*(1.-v);","float gleam=pow(max(0.,1.-abs(coord.x*.75+coord.y-1.35+shine)),13.);","col=col*(.955-shine*.08)+vec3(.034,.025,.015)*gleam+vec3(.21,.125,.056)*(halo*.24+exp(-max(r-cut,0.)*32.));","if(aperture>0.){"," vec2 uv=gl_FragCoord.xy/frameSize; float edge=r-aperture;"," float angle=atan(d.y*2.045,d.x);float fine=abs(sin(angle*32.+time*.27));"," float brass=exp(-abs(edge)*470.)+.47*exp(-abs(edge-.011)*725.);"," float tick=(1.-smoothstep(.07,.22,fine))*smoothstep(.009,.012,edge)*(1.-smoothstep(.016,.022,edge));"," vec3 sceneColor=texture2D(entry,uv).rgb;"," float glass=smoothstep(.0,.047,aperture);"," col=mix(col,sceneColor,glass*(1.-smoothstep(-.017,.011,edge)));"," col+=glass*vec3(.69,.34,.082)*(.73*brass+.42*tick+.076*exp(-abs(edge)*36.));","}","gl_FragColor=vec4(mix(col,vec3(.004,.009,.011)+.021*gleam,dark),1.);","#include <colorspace_fragment>","}"].join(`
`)});ai=Ee(It,se,Ae,0,0,.01),ai.renderOrder=2e3,Ae.depthTest=!1,Ee(It,new V.CircleGeometry(.068,32),Yt(725264),0,3.98,.016),Ee(It,new V.BoxGeometry(.09,1.07,.12),Zt,2.18,1.39,-.12),Ee(It,new V.BoxGeometry(.09,.9,.12),Zt,-2.18,1.65,-.12)}let Bn,ns,Xn,An;function En(St){Tt=new V.Group,Tt.position.z=-17,vn.add(Tt);const Zt=Xi();let se=8373;const Lt=()=>(se=se*16807%2147483647,se/2147483647);Bn=new V.WebGLRenderTarget(640,360,{type:V.UnsignedByteType,depthBuffer:!0,minFilter:V.LinearFilter}),An={crop:{value:new V.Vector2(0,1)},uMirror:{value:Bn.texture},uProgress:{value:0},uTime:{value:0},pixels:{value:new V.Vector2}};const Kt="varying vec3 w; void main(){w=(modelMatrix*vec4(position,1.)).xyz;w.z+=17.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",He=`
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
  float pulse=abs(fract(z*.105+uTime*.31)-.5);
  c+=vec3(.71,.42,.19)*exp(-dist*10.-pulse*33.);
  c+=vec3(.45,.22,.065)*exp(-abs(x)*.71)*smoothstep(.27,.51,q.y);
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
 }`;ns=Ee(Tt,new V.PlaneGeometry(70,46),new V.ShaderMaterial({uniforms:An,vertexShader:Kt,fragmentShader:He}),0,-2,19.215),ns.rotation.x=-Math.PI/2;const Oe=ot(2369321,.45,.41),We=ot(872527,.61,.26),xi=ot(13259032,.48,.23),an=ot(15375685,.85,.245),jn=ot(1315090,.37,.41),kn=ot(15254666,.27,.29),un=ot(16301938,.77,.21),$n=ot(8012318,.79,.3),on=Yt(16765834),qn=Yt(16732956),ks=Yt(6553572),Ln=new Map,Qe=new V.BoxGeometry,ve=new V.CylinderGeometry(.5,.5,1,24),ti=new V.TorusGeometry(.5,.063,6,28),qi=new V.SphereGeometry(.5,12,8),ln=new V.ExtrudeGeometry(In(.94,.94,.065),{depth:.86,curveSegments:3,bevelThickness:.07,bevelSize:.03,bevelSegments:2});ln.center();const Vn=new V.Object3D;function re(Gt,ee,ye,qt,De,ue,xe,Sn,xn=0,vi=0,yi=0){let Pi=Gt.id+"-"+ee.id;Ln.has(Pi)||Ln.set(Pi,{g:Gt,m:ee,data:[]}),Vn.position.set(ye,qt,De),Vn.scale.set(ue,xe,Sn),Vn.rotation.set(xn,vi,yi),Vn.updateMatrix(),Ln.get(Pi).data.push(Vn.matrix.clone())}function is(Gt,ee,ye,qt,De){let ue=-2+ye/2;re(ve,$n,Gt,-1.95,ee,qt*1.12,.1,qt*1.12),re(ve,De%2?an:We,Gt,ue,ee,qt,ye,qt),re(ve,un,Gt,ue+.5*ye-.032,ee,qt*1.02,.072,qt*1.02),re(ve,$n,Gt,ue+.5*ye+.013,ee,qt*.84,.013,qt*.84),re(Qe,an,Gt,ue+.5*ye+.029,ee,qt*.53,.017,.023);for(let xe=0;xe<2;xe++)re(ti,jn,Gt,ue+ye*(xe?-.29:.3),ee,qt,.98*qt,qt,Math.PI*.5)}function wi(Gt,ee,ye){const qt=new V.CatmullRomCurve3(Gt.map(De=>new V.Vector3(...De)));return Ee(Tt,new V.TubeGeometry(qt,28,ee,9,!1),ye)}const Yi=ot(5145134,.07,.53),_i=ot(9282364,.08,.5);function Ye(Gt,ee,ye,qt){for(let De=0;De<15;De++){let ue=De*.21,xe=De%2?1:-1,Sn=Gt+Math.sin(.7*ue+qt)*.27,xn=ye-ue,vi=ee+Math.sin(2*ue)*.17;re(ve,Yi,Sn,xn,vi,.027,.33,.027,.2,0,Math.cos(.7*ue+qt)*.2),re(qi,De%3?Yi:_i,Sn+xe*.134,xn-.064,vi,.35,.115,.47,.4,xe*.53,xe*-.8)}}function hi(Gt,ee,ye){let qt=1.15+Lt()*1.43;re(ln,ye%2?xi:We,Gt,-2+qt*.5,ee,1.51,qt,1.52),re(ln,$n,Gt,-1.96,ee,1.67,.22,1.63);for(let xn=0;xn<5;xn++)re(ln,jn,Gt,-2+qt*.4+xn*.116,ee+.761,.74,.052,.05);for(let xn of[-1,1])re(ve,an,Gt+.58*xn,-2+qt*.8,ee+.76,.118,.08,.118,Math.PI/2),re(ve,un,Gt+.58*xn,-2+qt*.16,ee+.76,.105,.08,.105,Math.PI/2);let De=Gt<0?1:-1;const ue=Gt+De*1.04,xe=qt-2;wi([[Gt,xe-.2,ee],[Gt,xe+.57,ee],[ue,xe+.6,ee],[ue,-1.47,ee]],.098,un);for(let xn=0;xn<4;xn++)re(ve,$n,ue,xe-.35+xn*.16,ee,.29,.077,.29);re(ve,$n,Gt,xe,ee,.44,.3,.44),re(qi,on,Gt+.39,xe-.6,ee+.77,.13,.13,.13);const Sn=Gt+De*.775;re(ve,an,Sn,xe-.64,ee,.94,.16,.94,0,0,Math.PI/2),re(ve,kn,Sn+De*.092,xe-.64,ee,.78,.02,.78,0,0,Math.PI/2),re(Qe,jn,Sn+De*.116,xe-.54,ee,.02,.39,.03,ye*.81);for(let xn=0;xn<16;xn++){let vi=xn*.31-.85;re(Qe,$n,Sn+De*.121,xe-.64+.31*Math.sin(vi),ee+.31*Math.cos(vi),.017,.017,.075,-vi)}}for(let Gt of[-1,1]){for(let ee=0;ee<12;ee++){let ye=-.4+ee*2.92+(Gt===1?.42:0),qt=Gt*(2.86+Lt()*.53),De=.24+Lt()*.32;re(ln,Oe,qt,-2+.5*De,ye,1.6,De,1.77),re(ln,jn,qt,-2+De,ye,1.32,.042,1.43);for(let ue=0;ue<10;ue++){let xe=ye+ue*.157-.71;for(let Sn of[-1,1])re(Qe,an,qt+Sn*.827,-1.96+.23*De,xe,.12,De*.55,.078),re(Qe,un,qt+Sn*.928,-1.947,xe,.24,.061,.096),re(Qe,$n,qt+Sn*.755,-1.96+De*.47,xe,.174,.062,.082)}for(let ue=0;ue<3;ue++)re(ve,ue%2?ks:qn,qt-Gt*.48,-1.96+De,ye+.16*ue,.061,.04,.061);is(qt-Gt*.63,ye+1.19,.4+Lt()*.51,.32+Lt()*.19,ee),is(qt-Gt*.17,ye+1.28,.22+Lt()*.4,.31,ee+1),is(qt+Gt*.77,ye+1.13,1.1+Lt()*1.48,.58,ee),ee%2===0&&(hi(Gt*(5.25+Lt()*.72),ye+1.1,ee/2+(Gt+1)/2),Ye(Gt*(5.3+Lt()*.43),ye,4.1,ee),Ye(Gt*(5.73+Lt()*.43),ye-.5,3.4,ee+.43));for(let ue=0;ue<6;ue++){let xe=Gt*(1.22+Lt()*.43),Sn=ye+Lt()*2.6;re(ln,$n,xe,-1.954,Sn,.16,.079,.14),re(ln,kn,xe,-1.923,Sn,.075,.041,.137)}re(ve,an,Gt*4,-1.2,ye,.088,1.6,.088),re(qi,un,Gt*4,-.41,ye,.16,.16,.16)}for(let ee=0;ee<3;ee++)re(ve,an,Gt*4,-.48-ee*.47,15,.052,33,.052,Math.PI/2)}const Oi=new V.TorusGeometry(6.32,.105,9,72,Math.PI),Ri=new V.TorusGeometry(6.11,.032,6,72,Math.PI);for(const Gt of[5.5,16,26.7,35.7]){Ee(Tt,Oi,$n,0,-1.81,Gt),Ee(Tt,Ri,un,0,-1.81,Gt);for(const ee of[-1,1])for(let ye=0;ye<2;ye++){let qt=(2.35+1.7*ye)*ee,De=2.76-ye*.75,ue=Gt+.22*ee;re(ve,an,qt,De+.83,ue,.052,1.85,.052),re(ve,$n,qt,De+.26,ue,.27,.21,.27),re(qi,on,qt,De,ue,.44,.46,.44),Qn(Tt,Zt,qt,De,ue+.23,2.65,2.65,.9),re(ti,an,qt,De-.13,ue,.45,.44,.45,Math.PI/2)}}for(const{g:Gt,m:ee,data:ye}of Ln.values()){const qt=new V.InstancedMesh(Gt,ee,ye.length);ye.forEach((De,ue)=>qt.setMatrixAt(ue,De)),Tt.add(qt)}const Ds=[];for(let Gt=0;Gt<470;Gt++)Ds.push((Lt()-.5)*11,Lt()*6-1.8,Lt()*35);const ui=new V.BufferGeometry;ui.setAttribute("position",new V.Float32BufferAttribute(Ds,3)),Xn=new V.Points(ui,new V.PointsMaterial({color:16768911,size:.032,transparent:!0,opacity:.74,depthWrite:!1})),Tt.add(Xn),Ce=ke(Tt,16755532,14,0,1.35,28,12),Ie=ke(Tt,16759913,26,0,2,16,17)}function Ci(St,Zt,se,Lt){It.visible=!1;const Kt=Zt+17;if(Ce.position.set(1.48*Math.sin(Kt*.54),1.1,Kt-3.1),Ie.position.set(-1.53,1.7,Kt-10),Xn.position.y=.07*Math.sin(se*67e-5),An.uProgress.value=Lt,An.uTime.value=se*.001,Ce.intensity=14*(1-Lt),Ie.intensity=26*(1-Lt),Tt.visible&&St<2.972&&(ns.visible=!1,It.visible=!1,pn.floor.visible=!1,Tt.scale.y=-1,Tt.position.y=-4,Pn.setRenderTarget(Bn),An.pixels.value.set(Bn.width,Bn.height),Pn.render(vn,On),Tt.scale.y=1,Tt.position.y=0,Pn.setRenderTarget(null),ns.visible=!0,It.visible=!1,pn.floor.visible=!0),Tt.visible&&pn.activate(!0),Pn.getDrawingBufferSize(An.pixels.value),St<1.47){const Ae=An.pixels.value;we||(we=new V.WebGLRenderTarget(Ae.x,Ae.y,{depthBuffer:!0}),we.texture.colorSpace=V.SRGBColorSpace),we.setSize(Ae.x,Ae.y),Pn.setRenderTarget(we)}Pn.render(vn,On),St<1.47&&Pn.setRenderTarget(null)}function zn(){pn?.pause(),qe=!0,body.classList.remove("wired","priming"),ri.style.opacity=0,playScene(),schedule()}async function ce(){if(!(!V||he||Fi||qe)){he=!0;try{const St=ri.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"high-performance",premultipliedAlpha:!0});if(!St)return zn();Pn=new V.WebGLRenderer({canvas:ri,context:St,alpha:!0,antialias:!0}),Pn.outputColorSpace=V.SRGBColorSpace,Pn.setClearColor(399638,1),vn=new V.Scene,vn.fog=new V.FogExp2(5523242,.019),Wi=new V.Group,vn.add(Wi),On=new V.PerspectiveCamera(2*Math.atan(Wn/(2*rn))*180/Math.PI,Je,.025,210),Wi.add(On),await cd();const Zt={},se=new V.TextureLoader,Lt=new Map,Kt={shelves:.025,pressureScreen:.025,"ad-studio-reel-0":.025,"aqua-jam-0":.025,"lift-off-0":.025,"pack-it-shut-0":.025,"paint-by-logic-0":3.1,"float-out-0":3.1,"level-decoder-reel-0":4.2,"game-forge-reel-0":5.2,"game-ideas-reel-0":5.2},Ae=Math.max(0,progress);await Promise.all(Object.keys(studioMaps).map(async Oe=>{const We=window.studioProxies?.[Oe],xi=We&&Ae<Kt[Oe],an=await se.loadAsync(xi?We:studioMaps[Oe]);an.colorSpace=V.SRGBColorSpace,an.anisotropy=4,Zt[Oe]=an,xi&&Lt.set(Oe,Kt[Oe])})),es=Oe=>{if(Lt.size)for(const[We,xi]of Lt){if(Oe<xi)continue;Lt.delete(We);const an=new Image;an.decoding="async",an.onload=()=>{const jn=Zt[We];jn.dispose(),jn.image=an,jn.needsUpdate=!0,ci()},an.onerror=()=>{window.addEventListener("online",()=>{Lt.set(We,xi),ci()},{once:!0})},an.src=studioMaps[We]}},vn.add(new V.HemisphereLight(16773084,3041375,1.14));const He=new V.DirectionalLight(16767649,2.4);He.position.set(4,5,2),vn.add(He),Zt.through.mapping=V.EquirectangularReflectionMapping,vn.environment=Zt.through,vn.environmentIntensity=.52,Ge(Zt["color-block-rush-0"]),En(Zt),pn=ud({T:V,scene:vn,images:Zt,camera:On,rig:Wi,renderer:Pn,display:It,screen:ai,geom:Ee,rounded:In,lit:ot,glow:Yt,lightTexture:Xi,glowAt:Qn,illum:ke,ease:Jn,smooth:_t}),pn.floor.visible=!1,Tt.traverse(Oe=>{Oe.isMesh&&(Oe.updateMatrix(),Oe.matrixAutoUpdate=!1)}),Fi=!0,body.classList.remove("priming"),ri.addEventListener("webglcontextlost",zn),nt(),Mn(progress,performance.now())}catch(St){console.warn("The still version is active.",St.message),zn()}}}let Ht=0,Mt=0;function nt(){if(scrollRange=0,!Fi||qe)return;const St=ri.clientWidth,Zt=ri.clientHeight,se=narrowRig.matches&&body.classList.contains("wired"),Lt=se?Zt*Je:St,Kt=Math.min(1900,Math.max(720,Math.round(Lt*Math.min(1.35,devicePixelRatio))));Ht=se?St/Lt:0;const Ae=se?Math.ceil(Kt*Ht*1.07):Kt,He=Math.ceil(Kt/Je*(se?1.07:1));(ri.width!==Ae||ri.height!==He)&&Pn.setSize(Ae,He,!1),se||(On.clearViewOffset(),On.aspect=Je,On.updateProjectionMatrix(),An.crop.value.set(0,1)),Mt=0}function yn(){const{zoom:St,pan:Zt}=portraitFrame,se=Ht/St,Lt=(1-Ht)*Zt+Ht*(1-1/St)*.5,Kt=Math.min(Math.max(0,Lt),Math.max(0,1-se));On.setViewOffset(Je,1,Kt*Je,0,se*Je,1),An.crop.value.set(Kt,se),St!==Mt&&(ri.style.setProperty("--zoom",St),Mt=St)}function Mn(St,Zt){if(qe)return;const se=Fi&&!qe&&!still&&(!mobile.matches||narrowRig.matches);if(body.classList.toggle("wired",se)!==Ts&&(Ts=se,playScene(),schedule(),queueMicrotask(()=>{sizeType(),nt(),mobile.matches&&(!se||stacked())&&go(current,!0)})),!se){ri.style.opacity=0,pn?.pause();return}ri.style.opacity=1,Ht&&yn(),es(St),pn.playMovies(St);const Lt=pn.clips[1];ai.material.uniforms.uImage.value=Lt.has?Lt.texture:Lt.backup,ai.material.uniforms.live.value=+Lt.has,pn.floor.visible=!1;const Kt=ai.material.uniforms;if(Kt.aperture.value=0,St<=1.125||St>=3){It.visible=!1,Tt.visible=!1,Ce.visible=Ie.visible=!1,pn.frames(St,Zt);return}Ce.visible=Ie.visible=!0,Tt.visible=!0,pn.frames(3,Zt,!0),It.visible=!1,Wi.position.set(0,0,0),Wi.quaternion.identity();const Ae=Jn(1.245,2.99,St),He=Math.sin(Ae*Math.PI),Oe=2.65-19.51*Ae,We=.17*Math.sin(2*Ae*Math.PI)*He,xi=-1.14+2.32*Ae-.35*He;On.position.set(We,xi,Oe),On.rotation.set(.039*He-Math.atan2(1.05,7.72)*Ae,.018*Math.sin(Ae*Math.PI*2)*He,.022*He*Math.sin(Ae*Math.PI*2)),Ci(St,Oe,Zt,Ae),St<1.47&&(Tt.visible=!1,Ce.visible=Ie.visible=!1,pn.frames(St,Zt,!0),Kt.entry.value=we.texture,Pn.getDrawingBufferSize(Kt.frameSize.value),Kt.aperture.value=.682*Jn(1.125,1.47,St),Pn.render(vn,On))}let li=0,Tn=0,Ts=!1;function ps(St){if(li=0,ticking&&!window.filming&&refresh(St),!Fi&&!he&&(!mobile.matches||narrowRig.matches)&&!still&&!panel.open&&!document.hidden&&ce(),panel.open||document.hidden){pn?.pause();return}if(window.filming)return;const Zt=1e3/60;(gi!==progress||St-Tn>=Zt-.55||!Ts)&&(gi=progress,St-Tn>Zt*2||St<Tn?Tn=St:St-Tn>=Zt-.55&&(Tn+=Zt),Mn(progress,St)),!still&&(!mobile.matches||narrowRig.matches)&&!qe&&ci()}function ci(){li||(li=requestAnimationFrame(ps))}addEventListener("scroll",ci,{passive:!0}),addEventListener("resize",()=>{nt(),gi=-1,ci()}),document.addEventListener("visibilitychange",ci),motion.addEventListener("click",ci),panel.addEventListener("close",ci),window.studioCamera={draw:Mn,wakeCam:ci,get workshop(){return pn},get ready(){return Fi},get failed(){return qe}},ci()})()})();
