// Single continuous tabletop scene, with time in seconds along the camera path.
async function createHarbor(THREE){
const board='assets/board.webp',pressureShot='../art/pressureglass-taskkeel-0.webp',golfShot='../art/mini-golf-0.webp'
const media=['aqua-jam','color-block-rush','lift-off','handover'].map((name,i)=>({
 movie:(i===3?'assets/':'../art/')+name+'.mp4',
 still:i===3?'assets/jelly.webp':'../art/'+name+'-0.webp'
}))
const row=[0.2653,0.2735,0.2735,0.2776,0.2816,0.2816,0.2816,0.2816,0.2857,0.2939,0.2939,0.2939,0.2939,0.302,0.3061,0.3143,0.3224,0.3347,0.3388,0.3388,0.3429,0.3429,0.3429,0.3429,0.3388,0.3388,0.3429,0.351,0.3551,0.3633,0.3714,0.3796,0.3837,0.3918,0.3959,0.4041,0.4082,0.4122,0.4122,0.4163,0.4163,0.4245,0.4245,0.4327,0.4367,0.4408,0.4449,0.4449,0.449,0.4531,0.4571,0.4612,0.4612,0.4612,0.4612,0.4612,0.4653,0.4653,0.4694,0.4735,0.4735,0.4776,0.4816,0.4939,0.498,0.498,0.4939,0.4939,0.498,0.498,0.498,0.498,0.498,0.4898,0.4898,0.4857,0.4857,0.4898,0.4939,0.498,0.498,0.5061,0.5102,0.5143,0.5184,0.5224,0.5265,0.5265,0.5306,0.5306,0.5306,0.5347,0.5347,0.5347,0.5388,0.5429,0.5469,0.5551,0.5551,0.5592,0.5633,0.5633,0.5673,0.5714,0.5755,0.5796,0.5755,0.5755,0.5755,0.5796,0.5796,0.5837,0.5878,0.5878,0.5918,0.5959,0.5959,0.6,0.6041,0.6082,0.6082,0.6122,0.6163,0.6245,0.6245,0.6245,0.6245,0.6245,0.6286,0.6286,0.6286,0.6327,0.6327,0.6327,0.6327,0.6286,0.6286,0.6286,0.6286,0.6286,0.6286,0.6327,0.6327,0.6367,0.6327,0.6327,0.6327,0.6327,0.6327,0.6367,0.6449,0.649,0.6449,0.6408,0.6367,0.6367,0.6367,0.6408,0.6449,0.6449,0.6449,0.6408,0.6367,0.6367,0.6367,0.6408,0.6408,0.6408,0.6408,0.6408,0.6408,0.6449,0.6449,0.6449,0.649,0.649,0.649,0.6449,0.6449,0.6408,0.6408,0.6408,0.6408,0.6408,0.6408,0.6449,0.6449,0.6449,0.6449,0.6408,0.6408,0.6367,0.6408,0.6449,0.649,0.649,0.6531,0.6531,0.6531,0.6531,0.6531,0.6612,0.6653,0.6694,0.6653,0.6653,0.6612,0.6571,0.6531,0.6531,0.6571,0.6571,0.6612,0.6612,0.6571,0.6531,0.6531,0.6571,0.6612,0.6612,0.6612,0.6612,0.6612,0.6612,0.6612,0.6653,0.6653,0.6694,0.6653,0.6653,0.6612,0.6612,0.6653,0.6612,0.6612,0.6571,0.6571,0.6612,0.6612,0.6653,0.6694,0.6694,0.6653,0.6653,0.6694,0.6694,0.6735,0.6776,0.6776,0.6816,0.6857,0.6857,0.6857,0.6857,0.6857,0.6898,0.6898,0.6898,0.6898,0.6857,0.6857,0.6898,0.6939,0.702,0.7061,0.7143,0.7143,0.7143,0.7143,0.7102,0.7102,0.7061,0.7061,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7143,0.7143,0.7143,0.7102,0.7102,0.7143,0.7143,0.7184,0.7143,0.7184,0.7184,0.7224,0.7265,0.7224,0.7224,0.7224,0.7224,0.7184,0.7184,0.7184,0.7184,0.7143,0.7143,0.7143,0.7184,0.7184,0.7224,0.7224,0.7224,0.7184,0.7184,0.7184,0.7143,0.7143,0.7143,0.7102,0.7102,0.7102,0.7143,0.7143,0.7102,0.7102,0.7061,0.702,0.698,0.702,0.702,0.7061,0.7061,0.7102,0.7061,0.7061,0.7061,0.7061,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7143,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7061,0.7061,0.702,0.7102,0.7143,0.7184,0.7224,0.7265,0.7306,0.7347,0.7347,0.7347,0.7306,0.7265,0.7224,0.7224,0.7224,0.7224,0.7224,0.7184,0.7184,0.7224,0.7265,0.7265,0.7265,0.7265,0.7224,0.7224,0.7224,0.7184,0.7184,0.7184,0.7184,0.7143,0.7143,0.7143,0.7184,0.7224,0.7224,0.7224,0.7224,0.7224,0.7224,0.7224,0.7224,0.7224,0.7224,0.7224,0.7184,0.7224,0.7224,0.7265,0.7265,0.7265,0.7265,0.7265,0.7265,0.7265,0.7306,0.7306,0.7306,0.7306,0.7306,0.7347,0.7347,0.7347,0.7347,0.7388,0.7388,0.7429,0.751,0.7592,0.7592,0.7633,0.7633,0.7633,0.7633,0.7633,0.7633,0.7633,0.7673,0.7633,0.7633,0.7673,0.7714,0.7755,0.7796,0.7837,0.7878,0.7918,0.7918,0.7918,0.7918,0.7878,0.7878,0.7918,0.7959,0.7959,0.7959,0.7918,0.7959,0.7959,0.7918,0.7918,0.7918,0.7918,0.7959,0.8,0.8,0.7918,0.7878,0.7878,0.7918,0.7918,0.7918,0.7918,0.7918,0.7918,0.7918,0.7878,0.7878,0.7878,0.7837,0.7837,0.7796,0.7755,0.7755,0.7714,0.7673,0.7633,0.7551,0.751,0.7469,0.7469,0.7469,0.7429,0.7429,0.7388,0.7388,0.7388,0.7388,0.7347,0.7347,0.7265,0.7224,0.7184,0.7143,0.7102,0.7102,0.7102,0.7102,0.7102,0.7061,0.702,0.702,0.702,0.702,0.702,0.7061,0.7102,0.7184,0.7184,0.7184,0.7143,0.7061,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.698,0.6939,0.6939,0.6939,0.702,0.7061,0.7102,0.7143,0.7184,0.7184,0.7224,0.7224,0.7265,0.7265,0.7265,0.7265,0.7306,0.7388,0.7429,0.7469,0.751,0.7551,0.7592,0.7592,0.7592,0.7592,0.7551,0.7551,0.7551,0.7551,0.7551,0.7551,0.7551,0.7551,0.7551,0.7551,0.751,0.7469,0.7429,0.7429,0.7469,0.751,0.751,0.751,0.7551,0.7592,0.7592,0.7592,0.7592,0.7633,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7714,0.7755,0.7837,0.7878,0.7837,0.7837,0.7796,0.7755,0.7755,0.7714,0.7755,0.7755,0.7714,0.7714,0.7714,0.7714,0.7714,0.7714,0.7673,0.7633,0.7592,0.7551,0.751,0.751,0.7429,0.7429,0.7429,0.7429,0.7429,0.7429,0.7429,0.7429,0.751,0.751,0.7469,0.7429,0.7429,0.7469,0.751,0.7551,0.7592,0.7592,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7633,0.7633,0.7592,0.7592,0.7592,0.7592,0.7592,0.7592,0.7592,0.7633,0.7592,0.7551,0.7551,0.751,0.751,0.751,0.751,0.751,0.751,0.7551,0.7551,0.7551,0.751,0.751,0.7551,0.7592,0.7592,0.7673,0.7673,0.7673,0.7714,0.7714,0.7714,0.7755,0.7755,0.7755,0.7796,0.7755,0.7714,0.7714,0.7714,0.7755,0.7755,0.7755,0.7755,0.7755,0.7755,0.7714,0.7714,0.7673,0.7673,0.7673,0.7714,0.7673,0.7673,0.7673,0.7633,0.7633,0.7633,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7633,0.7592,0.7633,0.7673,0.7673,0.7673,0.7714,0.7714,0.7755,0.7755,0.7755,0.7714,0.7673,0.7714,0.7714,0.7714,0.7714,0.7714,0.7714,0.7714,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7592,0.7592,0.7592,0.7592,0.7592,0.7592,0.7551,0.751,0.7469,0.7429,0.7388,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7306,0.7306,0.7306,0.7265,0.7265,0.7265,0.7224,0.7224,0.7224,0.7224,0.7184,0.7143,0.7102,0.7102,0.7143,0.7143,0.7143,0.7143,0.7184,0.7224,0.7224,0.7224,0.7224,0.7224,0.7184,0.7143,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7061,0.702,0.7061,0.7061,0.7102,0.7061,0.7061,0.7061,0.7061,0.7061,0.7102,0.7102,0.7102,0.7143,0.7143,0.7184,0.7184,0.7184,0.7184,0.7102,0.7061,0.702,0.702,0.702,0.7102,0.7143,0.7143,0.7143,0.7184,0.7224,0.7224,0.7265,0.7306,0.7306,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7306,0.7306,0.7265,0.7265,0.7265,0.7306,0.7306,0.7306,0.7306,0.7306,0.7306,0.7306,0.7347,0.7388,0.7429,0.751,0.7551,0.7551,0.7592,0.7633,0.7633,0.7592,0.7592,0.7592,0.7633,0.7673,0.7673,0.7714,0.7714,0.7673,0.7673,0.7673,0.7755,0.7755,0.7796,0.7837,0.7837,0.7796,0.7755,0.7714,0.7673,0.7633,0.7592,0.7592,0.7551,0.7592,0.7633,0.7673,0.7714,0.7755,0.7714,0.7714,0.7714,0.7755,0.7755,0.7755,0.7755,0.7796,0.7796,0.7796,0.7837,0.7837,0.7878,0.7918,0.7918,0.7959,0.8,0.8041,0.8082,0.8041,0.8041,0.8,0.8,0.7959,0.7959,0.7959,0.7959,0.7959,0.7959,0.7959,0.7959,0.7918,0.7918,0.7878,0.7755,0.7755,0.7755,0.7755,0.7796,0.7796,0.7796,0.7755,0.7755,0.7755,0.7796,0.7837,0.7878,0.7918,0.7918,0.7959,0.7959,0.7959,0.7959,0.7918,0.7918,0.7918,0.7918,0.7918,0.7918,0.7918,0.7878,0.7878,0.7878,0.7878,0.7878,0.7918,0.7959,0.7959,0.7918,0.7837,0.7755,0.7714,0.7714,0.7714,0.7714,0.7796,0.7837,0.7878,0.7918,0.7878,0.7837,0.7796,0.7796,0.7837,0.7837,0.7878,0.7878,0.7878,0.7878,0.7878,0.7878,0.7918,0.7918,0.7959,0.7959,0.7959,0.7918,0.7878,0.7918,0.7959,0.7959,0.7959,0.8,0.8,0.8,0.8041,0.8041,0.8082,0.8082,0.8082,0.8082,0.8082,0.8082,0.8122,0.8163,0.8204,0.8204,0.8245,0.8286,0.8286,0.8327,0.8327,0.8367,0.8367,0.8367,0.8408,0.8408,0.8408,0.8408,0.8408,0.8408,0.8367,0.8327,0.8327,0.8245,0.8204,0.8245,0.8286,0.8286,0.8286,0.8286,0.8245,0.8245,0.8204,0.8245,0.8286,0.8367,0.8449,0.849,0.849,0.8408,0.8367,0.8367,0.8367,0.8408,0.8367,0.8367,0.8327,0.8327,0.8327,0.8327,0.8327,0.8327,0.8327,0.8327,0.8286,0.8286,0.8286,0.8245,0.8204,0.8163,0.8122,0.8082,0.8082,0.8163,0.8163,0.8163,0.8122,0.8122,0.8082,0.8082,0.8082,0.8082,0.8122,0.8122,0.8163,0.8163,0.8163,0.8163,0.8163,0.8204,0.8245,0.8245,0.8245,0.8204,0.8204,0.8163,0.8163,0.8204,0.8245,0.8245,0.8245,0.8245]
const T=THREE,P=Math.PI,Q=P*2,H=P/2,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),step=(a,b,t)=>{let u=clamp((t-a)/(b-a));return u*u*(3-2*u)},mix=(a,b,t)=>a+(b-a)*t,V=(...a)=>new T.Vector3(...a)
let seed=643289
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.13,142),canvas=document.querySelector('#film')
const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:false})
renderer.setClearColor(0xffedd3);renderer.outputColorSpace=T.SRGBColorSpace
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
scene.background=new T.Color(0xffecd2);scene.fog=new T.Fog(0xffedd6,19,53)
const root=new T.Group;scene.add(root)
const bl=new T.HemisphereLight(0xfffaff,0xffceae,1.122);scene.add(bl)
const sun=new T.DirectionalLight(0xffedd7,2.12);scene.add(sun,sun.target)
sun.position.set(6,29,13);sun.target.position.set(19,0,-2)
const sh=sun.shadow;Object.assign(sh.camera,{left:-21,right:21,bottom:-19,top:19,near:.4,far:85})
const mobileGpu=matchMedia('(pointer:coarse)').matches, shadowSize=mobileGpu?1536:3072
sh.mapSize.set(shadowSize,shadowSize);sh.normalBias=.016;sh.bias=-.000149;sh.camera.updateProjectionMatrix();sun.castShadow=true
const rim=new T.DirectionalLight(0xfff9e9,1.048);rim.position.set(5,6,-8);scene.add(rim)
function texture(w,h,draw){
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;draw(cv.getContext('2d'),w,h)
 const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
const studio=texture(1024,512,(q,w,h)=>{
 let shade=q.createLinearGradient(0,0,0,h);for(const [s,c] of [[0,'#ffeed8'],[.32,'#897865'],[.44,'#6b625d'],[.54,'#211b22'],[.67,'#9a785c'],[1,'#625154']])shade.addColorStop(s,c)
 q.fillStyle=shade;q.fillRect(0,0,w,h)
 for(const [x,y,l,b] of [[20,55,70,190],[202,110,192,110],[452,85,38,138],[610,51,140,136],[860,130,101,92],[0,10,1024,37]]){q.fillStyle='#fffef9';q.fillRect(x,y,l,b)}
})
studio.mapping=T.EquirectangularReflectionMapping
scene.environment=studio;scene.environmentIntensity=.596
const mat=(col,rough=.39,metal=.02,more={})=>new T.MeshStandardMaterial({color:col,metalness:metal,roughness:rough,...more})
const simple=c=>new T.MeshBasicMaterial({color:c})
const milk=mat(0xffebd5),white=mat(0xfff9e7),blue=mat(0x095bd3,.3),deep=mat(0x11296c),royal=mat(0x103caa),mint=mat(0x039e98),sky=mat(0x4ac0ea)
const red=mat(0xd7230d,.306),redD=mat(0x98190a),tomato=mat(0xff5a2c),yellow=mat(0xffb703,.35),gold=mat(0xf29907,.277,.316),honey=mat(0xffd93e),metal=mat(0xf6a241,.233,.613)
const rubber=mat(0x252238,.56),navy=mat(0x10204c),black=mat(0x101931,.27),bark=mat(0x8c4421,.71),grass=mat(0x84b834,.79),field=mat(0x58a23c,.76),lit=simple(0xfff3ac)
const greens=[0x367934,0x589634,0x549f33,0x8fbe28,0x206139].map(c=>mat(c,.71))
const rocks=[0xeecaa0,0xffecd5,0xe7cfba,0xe2b894].map(c=>mat(c,.83))
const fleece=texture(256,256,(q,w,h)=>{
 q.fillStyle='#ecf1eb';q.fillRect(0,0,w,h)
 let v=939;const r=()=>(v=(v*16807)%2147483647)/2147483647
 for(let i=0;i<18000;i++){q.fillStyle=i%3===1?'#ffffff73':'#2a33162a';q.fillRect(r()*256,r()*256,1+r()*3,1+r())}
})
fleece.wrapS=fleece.wrapT=T.RepeatWrapping
for(let m of [...greens,grass,field]){
 m.map=fleece;m.bumpMap=fleece;m.bumpScale=.031;m.roughness=.92
}
for(let m of [...rocks,milk,white]){
 m.bumpMap=fleece;m.bumpScale=.008
}
const woodTex=texture(512,128,(q,w,h)=>{
 q.fillStyle='#ffe9cc';q.fillRect(0,0,w,h)
 for(let n=0;n<330;n++){q.strokeStyle=rand()>.5?'#804a2238':'#fff7d477';q.lineWidth=rand()*.946;q.beginPath();let y=rand()*h;q.moveTo(0,y);q.bezierCurveTo(130,y+rand()*6,373,y-8*rand(),w,y);q.stroke()}
})
const wood=mat(0xf1aa66,.56,.01,{map:woodTex}),maple=mat(0xffd18f,.55,.04,{map:woodTex}),planks=mat(0xc17540,.5,.02,{map:woodTex})
for(const m of [wood,maple,planks]){m.bumpMap=woodTex;m.bumpScale=.027}
function group(g,x=0,y=0,z=0){let o=new T.Group();g.add(o);o.position.set(x,y,z);return o}
const cache=new Map(),savings=new Map()
function geo(key,create){if(!cache.has(key))cache.set(key,create());return cache.get(key)}
const obj=new T.Object3D()
function object(g,shape,m,x,y,z,w=1,h=1,d=1,a=0,b=0,c=0,cast=true){
 let o=new T.Mesh(shape,m);g.add(o);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.set(a,b,c,'YXZ');o.castShadow=cast;o.receiveShadow=true;return o
}
function add(g,shape,m,x,y,z,w=1,h=1,d=1,a=0,b=0,c=0,cast=true){
 obj.position.set(x,y,z);obj.scale.set(w,h,d);obj.rotation.set(a,b,c,'YXZ');obj.updateMatrix()
 const key=g.id+'-'+shape.id+'-'+m.id+'-'+(cast?1:0)
 if(!savings.has(key))savings.set(key,{g,shape,m,cast,parts:[]})
 savings.get(key).parts.push(obj.matrix.clone())
}
function bake(){
 // Fold stationary subassemblies into their local bay so props retain depth at grazing angles.
 const bins=new Map();root.updateMatrixWorld(true)
 for(let {g,m,cast,shape,parts} of savings.values()){
  let v=g;while(v!==root&&!v.userData.pivot)v=v.parent
  const local=v.matrixWorld.clone().invert().multiply(g.matrixWorld)
  for(let mat of parts){
   mat.premultiply(local)
   let k=[shape.id,m.id,cast,v.id,v===root?Math.floor(mat.elements[12]/10):0].join('/')
   if(!bins.has(k))bins.set(k,{v,m,cast,shape,mm:[]});bins.get(k).mm.push(mat)
  }
 }
 for(let {v,m,cast,shape,mm} of bins.values()){
  let o=mm.length>1?new T.InstancedMesh(shape,m,mm.length):new T.Mesh(shape,m)
  if(mm.length>1){mm.forEach((v,i)=>o.setMatrixAt(i,v));o.computeBoundingSphere()}else o.matrix.copy(mm[0])
  o.matrixAutoUpdate=false;o.castShadow=cast;o.receiveShadow=true;v.add(o)
 }
 savings.clear()
}
function pivot(...args){let o=group(...args);o.userData.pivot=true;return o}
const baseBox=new T.BoxGeometry(),sphere=new T.SphereGeometry(.5,24,16),bead=new T.SphereGeometry(.5,12,9),stone=new T.DodecahedronGeometry(.52,2)
function bevelShape(w,h,d,r,n=3){
 r=Math.max(.0001,Math.min(r,w*.495,h*.495,d*.495))
 return geo('bevel'+[w,h,d,r,n],()=>{
  const p=2*n+1,o=new T.BoxGeometry(1,1,1,p,p,p),pos=o.attributes.position,nor=o.attributes.normal
  const half=V(w,h,d).multiplyScalar(.5),rest=half.clone().subScalar(r),point=V(),offset=V()
  for(let i=0;i<pos.count;i++){
   point.fromBufferAttribute(pos,i)
   offset.copy(point)
   for(const j of ['x','y','z']){const f=point[j];offset[j]=Math.sign(f)*Math.max(0,(Math.abs(f)*p-.50001)/n);point[j]=Math.sign(f)*rest[j]}
   offset.normalize();point.addScaledVector(offset,r)
   pos.setXYZ(i,point.x,point.y,point.z);nor.setXYZ(i,offset.x,offset.y,offset.z)
  }
  return o
 })
}
function box(g,m,x,y,z,w,h,d,r=.04,a=0,b=0,c=0){
 if(r<.002)add(g,baseBox,m,x,y,z,w,h,d,a,b,c)
 else add(g,bevelShape(w,h,d,r,r>.08?4:r>.036?2:1),m,x,y,z,1,1,1,a,b,c)
}
function cyl(g,m,x,y,z,r,h,axis=0,rt=r,n=32){
 add(g,geo('c'+[rt/r,n],()=>new T.CylinderGeometry(rt/r,1,1,n)),m,x,y,z,r,h,r,axis===2?H:0,0,axis===1?H:0)
}
function ball(g,m,x,y,z,w,h=w,d=w){add(g,w>.27?sphere:bead,m,x,y,z,w,h,d)}
function tor(g,m,x,y,z,r,t,up=false,a=0){add(g,geo('tor'+[r,t],()=>new T.TorusGeometry(r,t,8,r>.35?48:24)),m,x,y,z,1,1,1,up?H:0,a)}
function tube(g,m,pts,r,n=24){
 const line=new T.CatmullRomCurve3(pts.map(p=>V(...p)))
 add(g,new T.TubeGeometry(line,n,r,8,false),m,0,0,0)
}
function strut(g,m,a,b,r){
 const mid=V(...a).lerp(V(...b),.5),dir=V(...b).sub(V(...a)),rot=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.clone().normalize()),'YXZ')
 add(g,geo('strut',()=>new T.CylinderGeometry(1,1,1,16)),m,mid.x,mid.y,mid.z,r,dir.length(),r,rot.x,rot.y,rot.z)
}
function extr(g,m,shape,x,y,z,depth,b=.028,rx=0,ry=0,rz=0){
 let o=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelSegments:3,curveSegments:16})
 o.translate(0,0,-depth/2);add(g,o,m,x,y,z,1,1,1,rx,ry,rz)
}
const shadowTex=texture(128,128,q=>{let t=q.createRadialGradient(64,64,1,64,64,64)
for(const [k,c] of [[0,'#431b0d96'],[.48,'#45160857'],[.75,'#672d1425'],[1,'#542f0b00']])t.addColorStop(k,c)
q.fillStyle=t;q.fillRect(0,0,128,128)})
const shade=new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity:.78})
const quad=new T.PlaneGeometry()
function pool(g,x,y,z,w,d){add(g,quad,shade,x,y+.008,z,w,d,1,-H,0,0,false)}
const nightBlue=new T.Color(0x1539b1)
const ground=mat(0xffe5c5,.98)
object(root,quad,ground,0,-.01,0,310,280,1,-H,0,0,false)
const waterY=1.19,half=1.64
const tide=x=>1.97+1.56*Math.sin(x*.419-.37)+.6*Math.sin(x*.793+.1)
const river=x=>mix(tide(x),tide(x-92),step(79,85,x))
const slope=x=>(river(x+.005)-river(x-.005))*100
function ribbon(offset,height,width,rise,material,water=false){
 const vertices=[],uv=[],ix=[],n=1234
 for(let i=0;i<=n;i++){
  const x=-26+143*i/n,z=river(x)
  for(let j=0;j<2;j++){
   vertices.push(x,height+rise*j,z+offset+width*j);uv.push(x,j)
  }
  if(i){let a=i*2;ix.push(a-2,a-1,a,a-1,a+1,a)}
 }
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(vertices,3));o.setAttribute('uv',new T.Float32BufferAttribute(uv,2));o.setIndex(ix);o.computeVertexNormals()
 material.side=T.DoubleSide
 let k=object(root,o,material,0,0,0,1,1,1,0,0,0,!water)
 return k
}
// World-space ripples travel along the current. Parts of the waves cluster into
// a refracted pattern on the riverbed, with a softer reflected sky above it.
const waterM=new T.ShaderMaterial({
 uniforms:{t:{value:0},boat:{value:V()}},
 vertexShader:`
 varying vec2 v;
 varying vec3 point;
 void main(){
   v=uv;
   point=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
 }`,
 fragmentShader:`
 varying vec2 v;
 varying vec3 point;
 uniform float t;
 uniform vec3 boat;
 vec2 waves(vec2 p){
   vec2 a=vec2(0.0);
   a+=vec2(.94,.35)*sin(dot(p,vec2(4.15,1.52))-t*1.46+sin(p.y*4.1+t*.5))*.37;
   a+=vec2(.23,-.97)*cos(dot(p,vec2(1.82,-7.61))-t*1.71)*.23;
   a+=vec2(.82,.58)*sin(dot(p,vec2(7.96,5.63))+t*.87)*.15;
   a+=vec2(.94,-.32)*sin(dot(p,vec2(15.3,-5.24))-t*2.09)*.107;
   a+=vec2(.48,.88)*sin(dot(p,vec2(11.1,20.52))+t*1.88)*.054;
   return a;
 }
 void main(){
   float bank=min(v.y,1.-v.y);
   vec2 p=vec2(v.x,v.y*3.25);
   vec2 d=waves(p);
   vec3 eye=normalize(cameraPosition-point);
   float behind=boat.x-point.x;
   float trail=abs((v.y-.5)*3.25);
   float reach=smoothstep(-1.3,.65,behind)*(1.-smoothstep(2.2,5.3,behind));
   float crest=trail-.59-.18*behind;
   float froth=reach*(1.-smoothstep(.015,.22,abs(crest+d.x*.177)));
   d+=.24*reach*vec2(sin(crest*25.-t*3.66),cos(crest*18.-t*2.86));
   vec3 N=normalize(vec3(d.x*.63,1.,d.y*.76));
   vec3 R=reflect(-eye,N);
   float grazing=pow(1.-max(0.,dot(eye,N)),3.);
   vec2 b=p*vec2(1.2,1.6)+d*.73;
   vec2 cells=waves(b*.77+vec2(.48,2.49));
   float seam=abs(cells.x+.27*sin(b.y*3.+cells.y*4.))+abs(cells.y*.26);
   float caustic=1.-smoothstep(.025,.19,seam);
   vec3 deep=vec3(.006,.077,.348),shallow=vec3(.025,.376,.651);
   vec3 col=mix(deep,shallow,.44+.23*sin(v.y*5.4+.291*p.x)+.25*d.x);
   col+=vec3(.16,.42,.49)*caustic*(.407+.26*sin(p.x*1.66));
   col+=vec3(.026,.144,.147)*smoothstep(.06,.24,bank);
   col*=.53+.47*smoothstep(.0,.12,bank);
   float reflected=smoothstep(.246,.683,R.y+.1*R.x);
   vec3 sky=mix(vec3(.018,.148,.338),vec3(.93,.876,.767),reflected);
   col=mix(col,sky,.04+.287*grazing);
   float shine=pow(max(0.,dot(R,normalize(vec3(-.36,.862,-.58)))),30.);
   float band=smoothstep(.906,.986,cos(R.y*6.+R.z*2.3+R.x))*smoothstep(.23,.63,R.y);
   col+=vec3(1.,.94,.81)*(.314*shine+.106*band);
   col+=vec3(.12,.21,.28)*(1.-smoothstep(.0,.017,bank));
   float shadow=1.-smoothstep(.77,1.76,length((point.xz-boat.xz)*vec2(.72,1.)));
   col*=1.-.56*shadow;
   col=mix(col,vec3(.825,.936,.979),froth*.91);
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
 }`})
ribbon(-half,waterY,half*2,0,waterM,true)
for(let s of [-1,1]){
 const rim=s*half
 ribbon(rim,.814,0,.51,blue);ribbon(rim,1.324,s*.103,0,blue)
 ribbon(rim+s*.103,.96,0,.364,royal)
 ribbon(rim+s*.089,.85,0,.17,maple);ribbon(rim+s*.101,1.248,0,.036,sky)
}
ribbon(-half,.925,half*2,0,milk)
function archShape(w,h){
 let a=new T.Shape(),r=w*.318,u=h*.16
 a.moveTo(-w/2,0);a.lineTo(-r,0);a.lineTo(-r,u);a.absellipse(0,u,r,h*.631,P,0,true);a.lineTo(r,0);a.lineTo(w/2,0);a.lineTo(w/2,h);a.lineTo(-w/2,h);a.closePath();return a
}
const archMesh=new T.ExtrudeGeometry(archShape(2.24,.91),{depth:1.9,bevelSize:.018,bevelThickness:.018,bevelSegments:2,curveSegments:16});archMesh.translate(0,0,-.95)
for(let n=-9;n<49;n++){
 const x=n*2.26
 const a=archMesh.clone(),p=a.attributes.position
 for(let j=0;j<p.count;j++)p.setZ(j,p.getZ(j)*1.806+river(x+p.getX(j)))
 a.computeVertexNormals()
 add(root,a,n%3===1?red:milk,x,.01,0)
 pool(root,x,.002,river(x),6.42,6.7)
}

// The crowns are continuous, overlapping clumps. Their recessed areas are darker
// in the vertex colours, so even the smallest trees retain soft self-shadow.
const orchard = [0x87af28,0x4c9527,0x42904b,0x8db528,0x267f4b].map((c,i)=>
 mat(c,.91,0,{vertexColors:true,map:fleece,bumpMap:fleece,bumpScale:.04}))
function crownGeometry(variant) {
 const mesh=new T.IcosahedronGeometry(1,mobileGpu?10:15)
 const p=mesh.getAttribute('position'),n=mesh.getAttribute('normal')
 const rgb=[],v=V(),node=V(),out=V()
 const count=17+variant*4
 const nodes=Array.from({length:count},(_,i)=>{
  const y=2*(i+.48)/count-1,a=i*2.39996+variant,r=Math.sqrt(1-y*y)
  return V(Math.sin(a)*r,y,Math.cos(a)*r)
 })
 for(let i=0;i<p.count;i++){
  v.fromBufferAttribute(p,i).normalize()
  let lobe=0, weight=0
  out.set(0,0,0)
  for(const axis of nodes){
   const k=Math.exp((v.dot(axis)-1)*17)
   out.addScaledVector(axis,k);weight+=k;lobe+=Math.pow(k,1.3)
  }
  const l=Math.min(1,lobe),fuzz=Math.sin(51*v.x+8*v.z)*Math.cos(57*v.y)*Math.cos(43*v.z)
  const radius=.912+.149*l+.017*fuzz
  const color=(.64+.55*l+.266*v.y+.108*fuzz)*(1+.04*Math.cos(v.x*31+v.y*34))
  rgb.push(color*(.99+.12*v.y),color*1.04,color*(.95-.15*v.y))
  out.multiplyScalar(-2.1/Math.max(.00001,weight)).addScaledVector(v,3.1).normalize()
  p.setXYZ(i,v.x*radius,v.y*radius,v.z*radius)
  n.setXYZ(i,out.x,out.y,out.z)
 }
 mesh.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
 return mesh
}
const crowns=[0,1,2].map(crownGeometry)
const fir=new T.LatheGeometry([[0,.008],[.77,.011],[.919,.046],[.985,.093],[1,.153],[.948,.271],[.781,.477],[.57,.707],[.296,.918],[.136,.989],[0,1]].map(a=>new T.Vector2(...a)),28)
function tree(g,x,y,z,s,conifer=false){
 const a=group(g,x,y,z);a.scale.setScalar(s)
 cyl(a,bark,0,.566,0,.128,1.132,0,.069,14)
 pool(a,0,0,0,2.17,1.93)
 if(conifer){
  for(let j=0;j<3;j++){
   const r=.594-.107*j
   add(a,fir,greens[[4,0,1][j]],0,.427+j*.496,0,r,1.044,r)
  }
 }else{
  const variant=Math.floor(rand()*5)
  for(let side of [-1,1]){
   strut(a,bark,[0,.492,0],[side*.427,1.147,.066],.068)
   strut(a,bark,[side*.251,.891,.066],[side*.371,1.093,-.283],.041)
  }
  const ang=rand()*6.28
  add(a,crowns[variant%3],orchard[variant],0,1.572,0,.753,.784,.744,0,ang)
  for(let i=0;i<5;i++){
   const f=i*Q/5+ang,h=1.327+.16*Math.sin(f*3)
   add(a,crowns[(i+variant)%3],orchard[variant],.467*Math.sin(f),h,.462*Math.cos(f),.351,.404,.373,0,f)
  }
 }
}
function island(x,z,r,top=1.24,trees=true){
 const g=group(root,x,0,z)
 pool(g,0,0,0,r*3.6,r*3.3)
 cyl(g,milk,0,top*.38,0,r*.875,top*.76,0,r*.965,52)
 cyl(g,grass,0,top*.86,0,r*.96,top*.27,0,r*.904,52)
 tor(g,field,0,top*.917,0,r*.898,.104,true)
 for(let i=0;i<36;i++){
  let a=Q*i/36,d=rand()*.35+.35,R=r*(.88+rand()*.19)
  let X=R*Math.cos(a),Z=R*Math.sin(a)
  let c=rocks[i%4],Y=top*.412
  if(i%3===0){c=greens[(i*7)%5];Y=top*.535}
  add(g,i%3===0?bead:stone,c,X,Y,Z,d*1.737,d*.554+top*.818,d*1.687,0,a,d*.431)
  if(i%2===1)ball(g,i%5?white:yellow,X*.96,top+.17,Z*.96,.115)
 }
 if(trees)for(let j=0;j<7;j++){
  let a=-P+(j-1)*.602,s=(.65+.63*rand())*Math.min(1,r/2.1)
  tree(g,r*Math.cos(a)*.744,top,r*Math.sin(a)*.76,s,j%3===1)
 }
 g.position.y=0
 return group(g,0,top,0)
}
function buildLight(g){
 const cl=[yellow,white,yellow,white,yellow]
 for(let i=0;i<5;i++){
  const R=1.233-.115*i
  cyl(g,cl[i],0,.447+i*.884,0,R,.893,0,R-.115,64)
  if(i)tor(g,cl[i],0,.884*i,0,R,.018,true)
 }
 cyl(g,milk,0,.16,0,1.342,.32);tor(g,maple,0,.3,0,1.32,.056,true)
 pool(g,0,.032,0,3.48,3.21)
 box(g,blue,0,.612,1.154,.737,1.235,.186,.089,.13)
 ball(g,blue,0,1.21,1.084,.735,.694,.175);ball(g,metal,.21,.69,1.266,.115)
 for(let i=0;i<5;i++){
  let at=i*1.34+.42,a=group(g);a.rotation.y=at
  cyl(a,metal,0,2.57,.889,.194,.099,2);cyl(a,deep,0,2.57,.949,.139,.053,2)
 }
 cyl(g,maple,0,4.52,0,1.028,.242);tor(g,metal,0,4.626,0,1.026,.043,true)
 for(let i=0;i<16;i++){
  let a=Q*i/16
  cyl(g,metal,Math.sin(a)*.974,4.912,Math.cos(a)*.974,.018,.591)
  if(i%2===0)cyl(g,blue,Math.sin(a)*.618,5.158,Math.cos(a)*.618,.044,1.05)
 }
 tor(g,metal,0,5.21,0,.974,.035,true)
 cyl(g,white,0,4.73,0,.66,.186)
 cyl(g,lit,0,5.157,0,.23,.86);cyl(g,gold,0,5.657,0,.845,.143)
 add(g,geo('cap',()=>new T.SphereGeometry(1,48,14,0,Q,0,H)),yellow,0,5.714,0,.821,.624,.821)
 cyl(g,metal,0,6.34,0,.093,.22);ball(g,gold,0,6.51,0,.28)
 for(let i=0;i<3;i++)tor(g,white,0,5.019+.156*i,0,.404,.019,true)
}
const lightIsland=island(-2.9,-4.96,3.23,1.24,false)
buildLight(lightIsland)
function house(g,x,z,s,m){
 let a=group(g,x,0,z);a.scale.setScalar(s)
 box(a,milk,0,.61,0,1.9,1.26,1.29,.072)
 for(let k of [-1,1])box(a,m,k*.487,1.44,0,1.166,.154,1.55,.045,0,0,-k*.481)
 cyl(a,m,0,1.59,0,.13,.38)
 box(a,blue,0,.43,.672,.536,.831,.075,.028)
 for(let k of [-1,1])box(a,sky,k*.584,.691,.67,.289,.415,.065,.02)
}
house(island(4.5,-3.194,1.99,.959),0,.12,.849,red)
for(let [x,z,r] of [[-6.4,5.7,2.05],[.524,9.412,1.504],[12.25,5.638,1.729],[20.61,9.647,1.587],[29.28,6.08,1.328],[37.636,6.695,1.68],[47.24,8.472,2.448],[53.85,-12.1,2.98],[28,-13,3.3],[8.6,-13,3.67],[19.53,-12.48,3.017],[39.83,-13.16,3.152],[50.91,-11.6,2.333]]){
 let g=island(x,z,r,.62+r*.234)
 if(r>2&&x!==55.18)house(g,0,.28,.846,x%2>1?red:blue)
 else tree(g,-.13,0,0,.877,true)
}
function bridge(x){
 const g=group(root,x,0,river(x))
 g.rotation.y=H
 const a=new T.Shape()
 a.moveTo(-2.96,.03);a.lineTo(-2.58,.03);a.lineTo(-2.58,2.5);a.absellipse(0,2.5,2.58,1.435,P,0,true);a.lineTo(2.58,.03);a.lineTo(2.96,.03);a.lineTo(2.96,2.5);a.absellipse(0,2.50,2.96,1.78,0,P,false);a.closePath()
 extr(g,yellow,a,0,0,0,1.045,.05)
 for(let i=0;i<=20;i++){
  let v=P*(i+.1)/20.2,X=2.91*Math.cos(v),Y=2.52+1.798*Math.sin(v)
  box(g,maple,X,Y,0,.32,.105,1.06,.008,0,0,-Math.atan2(1.79*Math.cos(v),Math.sin(v)*2.91))
 }
 for(let s of [-1,1]){
  for(let k of [-1,1]){
   cyl(g,gold,k*2.856,1.97,s*.546,.13,3.88)
   ball(g,honey,k*2.856,3.95,s*.546,.397)
  }
  let pts=[]
  for(let j=0;j<=16;j++){
   let t=.254+(P-.508)*j/16,X=2.916*Math.cos(t),Y=3.49+1.574*Math.sin(t)
   pts.push([X,Y,.55*s])
   if(j%2===0)cyl(g,gold,X,Y-.423,.55*s,.054,.864)
  }
  tube(g,yellow,pts,.086)
  for(let k=0;k<7;k++){
   let X=s*(3.077+.315*k),Y=2.738-k*.387
   box(g,yellow,X,Y*.5,0,.325,Y,1.032,.025);box(g,maple,X,Y,0,.334,.101,1.079,.028)
  }
  for(let z of [-.543,.543]){
   tube(g,gold,[[s*2.85,3.911,z],[s*3.17,3.48,z],[s*4.969,1.18,z]],.056)
   for(let k=0;k<3;k++)cyl(g,gold,s*(3.71+k*.63),2.33-.787*k,z,.055,.922)
  }
 }
}
bridge(3.53);bridge(22.905)
const boat=pivot(root)
function hull(m,y,h,s){
 const a=new T.Shape()
 a.moveTo(-1.23,-.461);a.quadraticCurveTo(-1.235,-.73,-.821,-.73);a.bezierCurveTo(.454,-.76,1.094,-.636,1.421,0);a.bezierCurveTo(1.094,.636,.454,.76,-.821,.73);a.quadraticCurveTo(-1.235,.73,-1.23,.461);a.closePath()
 let g=group(boat,0,y,0);g.scale.set(s,1,s);extr(g,m,a,0,0,0,h,.064,-H)
}
hull(redD,.033,.35,.89);hull(red,.246,.394,1);hull(redD,.42,.061,1.02);hull(maple,.474,.068,.927)
box(boat,white,-.076,.78,0,1.25,.54,1.144,.075)
box(boat,white,.145,1.16,0,.833,.562,.94,.08)
box(boat,red,.145,1.473,0,1.04,.137,1.156,.065)
for(let s of [-1,1]){
 for(let j=0;j<2;j++){
  box(boat,navy,-.034+.357*j,1.231,s*.466,.265,.245,.037,.018)
  box(boat,navy,.567,1.227,s*(j*.291+.14),.034,.234,.215,.013)
 }
 for(let j=0;j<3;j++){
  let x=j*.397-.49
  cyl(boat,metal,x,.793,s*.57,.119,.058,2);cyl(boat,navy,x,.793,s*.61,.078,.025,2)
 }
 for(let j=0;j<4;j++){
  let x=-.944+.56*j
  tor(boat,rubber,x,.218,s*(.796-.089*x*x),.146,.069)
  strut(boat,milk,[x,.39,.758*s],[x,.547,.62*s],.024)
 }
}
cyl(boat,redD,-.685,1.228,0,.176,.765)
cyl(boat,rubber,-.685,1.573,0,.214,.181)
cyl(boat,white,-.685,1.326,0,.178,.141)
cyl(boat,metal,.104,1.704,0,.03,.34);ball(boat,yellow,.104,1.909,0,.151)
cyl(boat,blue,.973,.586,0,.087,.205);cyl(boat,blue,.973,.685,0,.122,.054)
const foam=[],puffs=[]
for(let i=0;i<44;i++)foam.push(object(boat,bead,white,0,0,0,1,1,1,0,0,0,false))
for(let i=0;i<4;i++)puffs.push(object(boat,sphere,white,0,0,0,1,1,1,0,0,0,false))
const buoys=[]
for(let j=0;j<53;j++){
 let x=-9+j*2.04
 if(Math.abs(x-3.53)<1||Math.abs(x-22.9)<1||Math.abs(x-53.51)<1||Math.abs(x-85.4)<1)continue
 let b=pivot(root,x,waterY,river(x)+1.262*(j%2?1:-1));buoys.push(b)
 ball(b,yellow,0,.045,0,.42,.444,.42);tor(b,milk,0,.076,0,.217,.028,true)
 cyl(b,gold,0,.291,0,.027,.137);tor(b,metal,0,.398,0,.072,.023)
}

// Projector media stay in their original aspect ratios at every camera angle.
const clips=[]
async function movie(id,uri,poster){
 const v=document.createElement('video')
 v.muted=true;v.loop=true;v.playsInline=true;v.preload='none';v.disablePictureInPicture=true;v.setAttribute('playsinline','');v.src=uri
 const tex=new T.VideoTexture(v);tex.colorSpace=T.SRGBColorSpace;tex.minFilter=T.LinearFilter
 const img=await new T.TextureLoader().loadAsync(poster)
 img.colorSpace=T.SRGBColorSpace
 clips[id]={v,tex,img,id,materials:[],on:false}
}
await Promise.all(media.map((s,i)=>movie(i,s.movie,s.still)))
const levelImage=await new T.TextureLoader().loadAsync(board)
levelImage.colorSpace=T.SRGBColorSpace
function mural(g,x,y,z,w,h,r,map,crop=[0,0,1,1],video=null){
 const a=new T.Shape(),X=w*.5,Y=h*.5
 a.moveTo(-X+r,-Y);a.lineTo(X-r,-Y);a.quadraticCurveTo(X,-Y,X,-Y+r);a.lineTo(X,Y-r);a.quadraticCurveTo(X,Y,X-r,Y);a.lineTo(-X+r,Y);a.quadraticCurveTo(-X,Y,-X,Y-r);a.lineTo(-X,-Y+r);a.quadraticCurveTo(-X,-Y,-X+r,-Y)
 const shape=new T.ShapeGeometry(a,12),p=shape.attributes.position,uv=shape.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,crop[0]+(p.getX(i)/w+.5)*crop[2],1-crop[1]-(.5-p.getY(i)/h)*crop[3])
 let m=new T.MeshBasicMaterial({map})
 if(video)video.materials.push(m)
 return object(g,shape,m,x,y,z,1,1,1,0,0,0,false)
}
function sign(g,x,y,z,w,h,t,col='#fff3d5',weight=800){
 const a=texture(Math.ceil(202*w),Math.ceil(202*h),(q,W,U)=>{
  q.fillStyle=col;q.font=weight+' '+U*.84+'px Strong, Arial';q.letterSpacing='1px';q.textAlign='center';q.textBaseline='middle';q.fillText(t,W/2,U*.53,W)
 })
 const m=new T.MeshBasicMaterial({map:a,transparent:true,depthWrite:false})
 return object(g,quad,m,x,y,z,w,h,1,0,0,0,false)
}
function pier(x,z,w,d,c=maple){
 let g=group(root,x,0,z);pool(g,0,.001,0,w*1.45,d*1.53)
 box(g,planks,0,1.137,0,w,.365,d,.119)
 let n=Math.round(w/.444)
 for(let i=0;i<n;i++)box(g,i%5===0?wood:c,w*((i+.5)/n-.5),1.38,0,w/n-.012,.191,d+.046,.028)
 for(let j=0;j<=Math.ceil(w/2.16);j++){
  let u=(w-.582)*(j/Math.ceil(w/2.16)-.5)
  for(let s of [-1,1]){
   let v=s*(d*.5-.041)
   cyl(g,bark,u,.777,v,.176,1.554)
   cyl(g,wood,u,1.564,v,.177,.073)
   for(let k=0;k<3;k++)tor(g,milk,u,1.216+.054*k,v,.181,.034,true)
  }
 }
 return group(g,0,1.476,0)
}
function crate(g,x,y,z,s,m,r=0){
 let a=group(g,x,y,z);a.rotation.y=r
 box(a,m,0,s*.5,0,s,s,s,.054)
 for(let j of [-1,1]){
  box(a,white,j*s*.261,s*.5,0,.041,s+.007,s+.009,.015)
 }
 pool(a,0,0,0,s*1.69,s*1.51)
}
function crane(g,x,z,h){
 const a=group(g,x,0,z);a.scale.setScalar(h)
 cyl(a,blue,0,.124,0,.59,.248)
 const boom=group(a,0,0,0);boom.rotation.y=.28
 for(let side of [-1,1]){
  for(let k of [-1,1])strut(boom,blue,[side*.417,.178,k*.296],[side*.15,2.562,k*.124],.086)
  strut(boom,royal,[-.36,.45,side*.24],[.266,1.41,side*.196],.058)
  strut(boom,royal,[.266,1.41,side*.196],[-.186,2.37,side*.155],.058)
 }
 box(boom,yellow,.673,2.542,0,2.984,.199,.387,.042)
 box(boom,yellow,.673,2.945,0,2.978,.112,.26,.036)
 for(let j=0;j<8;j++)strut(boom,gold,[-.773+j*.36,j%2?2.57:2.947,0],[-.413+j*.36,j%2?2.947:2.57,0],.048)
 cyl(boom,red,0,2.81,0,.373,.532,2);cyl(boom,blue,0,2.81,.287,.261,.079,2)
 cyl(boom,navy,1.951,2.014,0,.02,.985);cyl(boom,navy,1.951,1.531,0,.09,.131,2)
 for(let j of [-1,1])strut(boom,navy,[1.951,1.531,0],[1.951+j*.291,1.252,0],.017)
 crate(boom,1.951,.661,0,.582,yellow)
}
function cabinet(parent,x,z,m,k,label,ang=0){
 const isAd=k>=3,a=group(parent,x,0,z);a.rotation.y=ang
 pool(a,0,0,0,5.01,3.134)
 box(a,m,0,.391,0,3.837,.76,1.811,.175)
 box(a,navy,0,.091,0,3.566,.184,1.73,.069)
 box(a,white,0,.444,.894,2.885,.39,.061,.026)
 sign(a,0,.439,.928,2.65,.306,label,'#122b61')
 for(let s of [-1,1])cyl(a,metal,s*1.633,.411,.905,.064,.082,2)
 const b=group(a,0,3.64,0);b.rotation.x=-.067
 box(b,m,0,0,-.13,3.773,6.222,.759,.318)
 box(b,white,0,0,.114,3.562,6.011,.356,.16)
 box(b,navy,0,0,.206,3.391,5.847,.231,.114)
 const clip=clips[isAd?3:k],crop=k===3?[114/1280,99/720,302/1280,536/720]:k===4?[864/1280,99/720,301/1280,536/720]:undefined
 mural(b,0,0,.325,3.154,5.607,.134,clip.img,crop,clip)
 box(a,m,0,.72,.765,3.86,.214,.497,.096)
 if(!isAd){
   cyl(a,navy,-1.362,.863,.779,.221,.073)
   cyl(a,metal,-1.362,1.028,.779,.053,.347);ball(a,red,-1.362,1.219,.779,.345)
   for(let j=0;j<3;j++){
    cyl(a,navy,.654+j*.389,.846,.811,.166,.048)
    cyl(a,[honey,white,tomato][j],.654+j*.389,.901,.811,.14,.095)
   }
 }else{
  for(let i=0;i<=8;i++)box(a,i===0?yellow:milk,-1.51+i*.375,.799,.946,.177,.115,.132,.024)
 }
 return a
}
const games=pier(13.116,-4.917,19.38,5.84)
crane(games,-8.672,.591,1.222)
const gameX=[8.271,13.574,18.858]
for(let j=0;j<3;j++){
 cabinet(games,gameX[j]-13.116,j===1?-.418:.132,[blue,red,mint][j],j,['AQUA JAM','COLOR BLOCK RUSH','GIFT STACK'][j],[.168,0,-.161][j])
}
for(let [x,j] of [[-8.1,1],[-2.25,0],[3.159,2],[8.44,1]]){
 crate(games,x,0,1.637,.748,[yellow,blue,red][j],.11)
 crate(games,x,.756,1.637,.562,[mint,red,white][j],-.2)
 crate(games,x+.515,0,2.06,.454,honey,-.22)
 tree(games,x,0,-1.35,1.313,true)
}
const parcels=[]
for(let i=0;i<3;i++){
 let x=21.429+(i-1)*.524,y=5.411+[.27,1.16,.45][i],z=-3.509+(i-1)*.376
 const g=pivot(root,x,y,z);parcels.push({g,y})
 let m=[red,yellow,blue][i];ball(g,m,0,.15,0,.771,.958,.771)
 cyl(g,m,0,-.342,0,.074,.158)
 strut(g,bark,[0,-.36,0],[0,-1.288,0],.013)
 crate(g,0,-1.766,0,.476,[yellow,mint,red][i],.39)
}
// A miniature version of the captured curve. Each post samples the actual reel.
const chart=pier(30.839,-4.975,14.27,5.25,wood)
const base=group(chart,0,0,0)
box(base,deep,0,.226,0,13.865,.52,4.125,.21)
box(base,blue,0,.587,0,13.808,.265,4.06,.112)
box(base,royal,0,1.081,-.18,13.541,1.112,3.514,.281)
box(base,blue,0,1.601,-.18,13.528,.204,3.52,.096)
box(base,deep,0,.987,1.562,13.492,.715,.189,.092)
const bars=[],total=56
for(let i=0;i<total;i++){
 const u=i/(total-1),x=(u-.5)*12.92,value=row[Math.round(u*1080)]
 const col=i<16?honey:i<37?yellow:gold
 const g=pivot(base,x,1.705,.873)
 const len=(.17+value*3.07)
 box(g,col,0,len/2,0,.194,len,.856,.083)
 box(g,milk,0,len+.014,0,.137,.03,.694,.013)
 bars.push({g,len,x})
 box(base,i%5===0?yellow:sky,x,1.43,1.589,.041,i%5===0?.241:.111,.062,.008)
}
for(let j=0;j<5;j++)sign(base,-6.24+j*3.12,.932,1.663,1,.469,''+(j?j*100:1))
const chase=pivot(base)
cyl(chase,red,0,0,0,.17,.16,2)
cyl(chase,white,0,0,.091,.093,.062,2)
box(chase,white,0,-1.83,0,.033,3.63,.037,.014)
const exam=group(base,-3.81,0,-1.01)
box(exam,deep,0,3.136,0,.903,5.342,.53,.181)
box(exam,blue,0,5.425,0,5.302,3.767,.584,.281)
box(exam,yellow,0,5.425,.204,4.969,3.451,.267,.119)
mural(exam,0,5.43,.342,4.754,2.973,.124,levelImage,[209/1280,204/720,568/1280,354/720])
box(exam,red,0,7.484,.12,2.582,.683,.408,.148);sign(exam,0,7.487,.334,2,.444,'LEVEL 18')
const titleBoard=group(base,2.611,0,-1.453)
for(let x of [-2.94,2.94]){cyl(titleBoard,navy,x,1.923,0,.172,1.7);cyl(titleBoard,yellow,x,1.765,0,.249,.237)}
box(titleBoard,deep,0,4.186,0,7.431,4.381,.469,.21)
box(titleBoard,royal,0,4.258,.235,7.17,3.976,.136,.061)
sign(titleBoard,0,5.828,.331,6.329,.659,'LEVEL DECODER')
sign(titleBoard,0,4.806,.331,5.995,1.298,'400 LEVELS','#ffdc53')
for(let i=0;i<6;i++)for(let j=0;j<40;j++){
 box(titleBoard,(i+j*23)%13===0?yellow:sky,(j-19.5)*.153,4.044-i*.218,.314,.105,.133,.065,.016)
}
// Movie equipment, film track and paired recording / interactive take.
const cinema=pier(45.28,-4.599,15.78,5.744)
const adX=46.294
cabinet(cinema,adX-45.28-2.173,.23,red,3,'VIDEO AD',.073)
cabinet(cinema,adX-45.28+2.173,.23,blue,4,'PLAYABLE AD',-.073)
const projector=group(cinema,-5.551,.04,1.07)
projector.rotation.y=.18
const wheels=[]
for(let s of [-1,1]){
 for(let z of [-1,1]){
  strut(projector,maple,[s*.375,2.93,z*.267],[s*.977,.09,z*.762],.108)
  cyl(projector,red,s*.977,.135,z*.762,.169,.27)
 }
 const g=pivot(projector,s*.879,5.15,.02);wheels.push(g)
 cyl(g,rubber,0,0,0,.759,.493,2)
 for(let z of [-1,1]){
  cyl(g,honey,0,0,z*.277,.838,.115,2,.838,56)
  tor(g,gold,0,0,z*.329,.809,.033)
  for(let j=0;j<6;j++){
   let X=Math.cos(j*Q/6)*.531,Y=Math.sin(j*Q/6)*.531
   cyl(g,redD,X,Y,z*.345,.185,.04,2);cyl(g,rubber,X,Y,z*.368,.157,.019,2)
  }
  cyl(g,metal,0,0,z*.372,.195,.105,2);cyl(g,navy,0,0,z*.436,.11,.073,2)
 }
}
cyl(projector,blue,0,2.69,0,.612,.43)
box(projector,red,0,3.696,0,2.716,1.859,1.642,.276)
box(projector,redD,0,3.694,.82,2.109,1.238,.117,.058)
sign(projector,0,3.706,.893,1.867,.384,'AD STUDIO')
for(let s of [-1,1])for(let j of [-1,1])cyl(projector,metal,s*.935,3.696+j*.433,.88,.067,.046,2)
const lamp=group(projector,1.343,3.704,0);lamp.rotation.y=-.745
cyl(lamp,gold,.271,0,0,.472,.672,1)
cyl(lamp,yellow,.752,0,0,.822,.534,1,.526)
tor(lamp,blue,1.022,0,0,.708,.129,false,H)
cyl(lamp,deep,1.048,0,0,.586,.117,1);ball(lamp,sky,1.143,0,0,.257,1.062,1.062)
for(let i=0;i<7;i++)box(projector,yellow,-.768+.239*i,2.97,.799,.131,.08,.081,.025)
for(let i=0;i<3;i++)crate(cinema,6.029+.116*i,i*.71,.917,.706,[yellow,blue,red][i],.21*i)
tree(cinema,6.51,0,-.609,1.659,true)
const tape=group(root)
const spool=pivot(tape,34.69,2.024,-1.973)
box(tape,blue,34.69,1.904,-2.48,1.24,1.042,.73,.079)
cyl(spool,deep,0,0,0,.552,.59,2)
cyl(spool,yellow,0,0,.357,.596,.107,2)
for(let i=0;i<5;i++)cyl(spool,rubber,.377*Math.cos(i/5*Q),.377*Math.sin(i/5*Q),.427,.111,.033,2)
cyl(spool,metal,0,0,.42,.162,.14,2)
const guide=new T.CatmullRomCurve3([
 V(34.62,2.056,-1.928),V(35.33,2.48,-1.727),V(36.848,2.762,-1.089),
 V(37.913,2.704,-1.162),V(38.817,3.19,-1.904),V(39.234,4.483,-2.535),V(39.096,5.562,-3.417)
])
const filmMap=texture(1536,384,(q,W,U)=>{
 q.fillStyle='#231927';q.fillRect(0,0,W,U)
 const poster=clips[3].img.image
 for(let j=0;j<8;j++){
  for(let k=0;k<4;k++)for(let y of [16,U-41])q.clearRect(j*192+k*48+11,y,31,24)
  q.drawImage(poster,j%2?864:114,153,300,466,j*192+7,56,178,272)
 }
})
filmMap.wrapS=T.RepeatWrapping
const ribbonGeo=new T.BufferGeometry(),filmPts=[],filmIx=[],filmUV=[]
for(let j=0;j<=128;j++){
 let t=j/128,center=guide.getPointAt(t),tang=guide.getTangentAt(t)
 let u=V().crossVectors(V(0,0,1),tang).normalize().multiplyScalar(.498)
 for(let s of [-1,1]){
  let pos=center.clone().addScaledVector(u,s)
  filmPts.push(pos.x,pos.y,pos.z);filmUV.push(t*2.444,(s+1)*.5)
 }
 if(j){let k=2*j;filmIx.push(k-2,k,k-1,k,k+1,k-1)}
}
ribbonGeo.setAttribute('position',new T.Float32BufferAttribute(filmPts,3))
ribbonGeo.setAttribute('uv',new T.Float32BufferAttribute(filmUV,2));ribbonGeo.setIndex(filmIx);ribbonGeo.computeVertexNormals()
object(tape,ribbonGeo,new T.MeshBasicMaterial({map:filmMap,side:T.DoubleSide,alphaTest:.44}),0,0,0)
const flags=pivot(cinema,1.035,3.618,1)
cyl(flags,yellow,0,0,0,.387,.165,2)
box(flags,deep,-.032,0,.091,.413,.075,.061,.016)
for(let i of [-1,1])box(flags,deep,.107,i*.078,.091,.233,.079,.063,.019,0,0,-i*.78)
// Single-piece porcelain clouds. Blend the lobes before computing the normals
// so the contact shadow pass doesn't leave seams between the lobes.
const porcelain=mat(0xfff9ef,.79)
const cloudMesh=(()=>{
 const m=new T.SphereGeometry(1,62,32),p=m.attributes.position
 const lobes=[[-1.2,0,-.11,.57],[-.66,.17,.097,.7],[.03,.32,0,.92],[.821,.038,.15,.644],[1.245,-.022,-.07,.447],[-.21,.064,.65,.566]]
 for(let i=0;i<p.count;i++){
  const v=V().fromBufferAttribute(p,i).multiply(V(1.87,1.19,1.34)).normalize()
  let radius=1.4
  for(let n=0;n<10;n++){
   let d=3
   for(const [x,y,z,r] of lobes){
    const a=Math.hypot(radius*v.x-x,radius*v.y-y,radius*v.z-z)-r
    d=Math.min(a,d)-Math.pow(Math.max(.326-Math.abs(a-d),0),2)/1.304
   }
   radius-=d
  }
  p.setXYZ(i,v.x*radius,v.y*radius*(v.y<0?.79:1),v.z*radius)
 }
 m.computeVertexNormals()
 return m
})()
function addCloud(x,y,z,s){
 add(root,cloudMesh,porcelain,x,y,z,s,s,s,0,.26*Math.sin(x),0,false)
}
for(let x of [6,11,19,23,36,47,53,60])addCloud(x,7.92+rand()*2.08,-16-rand()*6,.84+rand()*.4)
// Painted harbor. The two ends share the same island geometry and layout.
const pressureTex=await new T.TextureLoader().loadAsync(pressureShot)
const golfTex=await new T.TextureLoader().loadAsync(golfShot)
for(let m of [golfTex,pressureTex]){m.colorSpace=T.SRGBColorSpace;m.anisotropy=8}
const sage=mat(0x8eb82a,.93,.005,{map:fleece,bumpMap:fleece,bumpScale:.019})
const pine=mat(0x234a2a,.9,.01,{map:fleece})
function bush(g,x,y,z,r,m=field,flowers=false){
 let a=group(g,x,y,z);a.scale.setScalar(r)
 pool(a,0,.01,0,2.86,2.51);ball(a,m,0,.275,0,1.95,1.18,1.625)
 for(let j=0;j<17;j++){
  let f=j*2.4,Y=.32+.568*(j/16),R=.763*Math.sqrt(1-j/17)
  ball(a,j%4===0?sage:m,Math.cos(f)*R,Y,Math.sin(f)*R,.399,.473,.422)
 }
 if(flowers)for(let i=0;i<4;i++){
  let X=.58*Math.cos(i*2.4),Z=.46*Math.sin(i*2.4)
  for(let k=0;k<5;k++)ball(a,white,X+.112*Math.sin(k*Q/5),.916,Z+.112*Math.cos(k*Q/5),.161,.118,.161)
  ball(a,honey,X,.987,Z,.136)
 }
}
// Small angled leaves, tufts and daisies break the silhouette of the rock ring.
const blade=(()=>{
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([0,0,0,-.22,.42,.13,0,.5,.22,.22,.42,.13,0,.96,.45],3))
 g.setIndex([0,2,1,0,3,2,1,2,4,2,3,4]);g.computeVertexNormals();return g
})()
const leafPaint=[0x759923,0x456c1d,0xaecc35].map(c=>mat(c,.78,.03,{side:T.DoubleSide}))
function garden(a){
 for(let j=0;j<44;j++){
  const f=Q*j/44,r=2.692+.231*Math.sin(2.4*j),x=Math.cos(f)*r,z=Math.sin(f)*r
  if(z>0&&Math.abs(x)<.393)continue
  for(let k=0;k<6;k++){
   const s=.174+.163*(.5+.5*Math.sin(k*5.12+j*.714))
   add(a,blade,leafPaint[(j+k)%3],x,.071,z,s,s,s,.17+k*.089,f+k*2.39,.25)
  }
  if(j%4===0){
   const g=group(a,x,.348,z)
   g.rotation.x=.488
   for(let n=0;n<5;n++)ball(g,white,.075*Math.cos(n*Q/5),0,.075*Math.sin(n*Q/5),.115,.07,.117)
   ball(g,yellow,0,.038,0,.112)
  }
 }
 for(let [x,z,s,k] of [[-1.91,-1.423,1.28,0],[-1.411,-2.193,1.17,1],[1.622,-1.699,1.33,0],[2.237,-.679,1.04,1],[-2.488,.263,.916,1]])tree(a,x,0,z,s,!!k)
 for(let j=0;j<18;j++){
  const f=j*Q/18,R=2.505+.104*Math.sin(j*16)
  let X=Math.cos(f)*R,Z=Math.sin(f)*R
  if(Z>0&&Math.abs(X)<.771)continue
  if(j%3!==2)bush(a,X,.016,Z,.356+(j%2)*.133,[sage,field,pine][j%3],j%4===1)
  else add(a,stone,rocks[1],X,.157,Z,.628,.543,.463,0,f,.281)
 }
 for(let i=0;i<4;i++)box(a,rocks[1],.083*Math.sin(i),.045,1.491+i*.388,.65,.13,.322,.059,0,.12*Math.sin(i*3),0)
 for(let j=0;j<9;j++){
  let f=-1.98+j*.452
  if(Math.abs(f)<.26)continue
  let X=Math.sin(f)*1.752,Z=Math.cos(f)*1.744
  bush(a,X,.02,Z,.37,j%2?sage:field,j%3===1)
 }
 for(let k=0;k<8;k++)box(a,blue,(k-3.5)*.073,.641,1.256,.022,.845,.037,.011,.096)
 cyl(a,sky,0,.974,1.2,.121,.09,2);tor(a,metal,0,.974,1.25,.128,.026)
 const glass=mat(0x79b6e2,.16,.126,{transparent:true,opacity:.198,depthWrite:false})
 object(a,new T.CylinderGeometry(.631,.631,1,48,1,true),glass,0,5.143,0,1,1,1,0,0,0,false)
 for(let i=0;i<6;i++){
  let f=Q*i/6
  cyl(a,metal,.614*Math.cos(f),5.149,.614*Math.sin(f),.016,.992)
 }
 ball(a,lit,0,5.163,0,.667,.783,.667)
 tor(a,gold,0,5.755,0,.816,.021,true)
}
const sameSeed=seed
garden(lightIsland)
const farLight=island(89.1,-4.96,3.23,1.24,false)
buildLight(farLight);seed=sameSeed;garden(farLight)
for(const offset of [0,92]){
 addCloud(offset-10.14,6.54,-11.79,.968)
 addCloud(offset+4.87,8.32,-19.13,1.25)
}
for(let i=0;i<42;i++){
 const x=(i-2)*2.26,g=group(root,x,0,river(x))
 for(let s of [-1,1]){
  const X=s*.941,off=river(x+X)-river(x)
  box(g,redD,X,.116,off,.405,.22,3.63,.019,0,0,0)
 }
}
for(let x of [10.93,16.23,21.689,23.4,38.17,51.734,56.375,67.28,80.25,94.47]){
 const g=island(x,-9.417,1.782,.908,false)
 tree(g,.84,0,-.35,.927,true);tree(g,-.65,0,-.475,1.318,false)
 bush(g,.24,0,.68,.551,sage,true)
}
for(let [x,z,r] of [[57.4,7.265,1.78],[63.83,7.26,1.696],[70.366,9.41,1.821],[72.77,-14.27,2.331],[97.47,-3.194,1.934],[99.13,-10.916,2.467]]){
 const a=island(x,z,r,.62+r*.234)
 if(r>2)house(a,0,.28,.846,x>96?red:blue)
 else bush(a,0,0,0,.751,sage,true)
}
for(let j=0;j<3;j++){
 let g=group(games,gameX[j]-13.116,0,j===1?-.418:.132);g.rotation.y=[.168,0,-.161][j]
 for(let k of [-1,1]){
  const X=k*1.783
  for(let n=0;n<6;n++)cyl(g,metal,X,1.086+n*.953,.477-n*.065,.035,.036,2)
  for(let n=0;n<4;n++)box(g,navy,X,.31+n*.076,.91,.131,.031,.045,.012)
 }
}
for(let side of [-1,1]){
 const g=group(boat,-.298,.893,side*.643)
 tor(g,red,.0,0,0,.166,.047)
 for(let j=0;j<4;j++)box(g,white,.165*Math.cos(j*H),.165*Math.sin(j*H),0,.107,.073,.103,.018,0,0,j*H)
 for(let j=0;j<4;j++)strut(boat,metal,[.67+j*.149,.466,side*(.573-.081*j)],[.67+j*.149,.668,side*(.573-.081*j)],.015)
 strut(boat,white,[.67,.667,side*.573],[1.125,.667,side*.33],.021)
}
bridge(53.51);bridge(85.4)


// Three workstations, one Unity build. The monitor uses the original Pressureglass capture.
const yard=pier(61.993,-4.663,15.612,6.572,wood)
const shed=group(yard,0,0,-1.17), crew=[],lights=[]
for(const s of [-1,1]){
 const c=group(shed,s*5.378,0,-.368)
 box(c,milk,0,2.634,0,1.372,5.282,2.983,.216)
 box(c,red,0,.342,0,1.537,.673,3.168,.137)
 for(let i=0;i<4;i++)box(c,i%2?red:milk,0,5.57+i*.34,-.487,.876,.398,.912,.102)
 cyl(c,blue,0,7.04,-.487,.611,.249)
 for(let n=0;n<3;n++){
  box(c,navy,0,1.3+n*1.329,1.492,.93,.99,.111,.055)
  for(let k of [-1,1])for(let q of [-1,1])box(c,k*q===1?lit:sky,k*.214,1.3+n*1.329+.231*q,1.555,.373,.411,.045,.013)
 }
 for(let x of [-.31,.31])cyl(c,gold,x,2.622,1.703,.046,4.52)
 for(let i=0;i<12;i++)strut(c,gold,[-.31,.52+i*.353,1.72],[.31,.52+i*.353,1.72],.044)
 for(let j=0;j<4;j++)box(shed,blue,s*(2.115+j*.72),1.296,.241,.247,2.681,.833,.065)
}
box(shed,red,0,5.356,0,10.053,5.836,2.77,.584)
box(shed,redD,0,5.298,1.179,9.8,5.694,.772,.384)
box(shed,blue,0,5.24,1.431,9.547,5.466,.44,.195)
box(shed,navy,0,5.24,1.62,9.316,5.328,.169,.083)
mural(shed,0,5.24,1.716,9.101,5.12,.132,pressureTex)
box(shed,deep,0,8.338,.59,5.068,.774,1.289,.178)
sign(shed,0,8.344,1.247,4.278,.568,'PRESSUREGLASS','#fff3db',850)
for(let i=-5;i<=5;i++)box(shed,i%2?yellow:milk,i*.82,8.244,-.246,.745,.16,1.75,.048)
for(let k of [-1,1])for(let j=0;j<6;j++)cyl(shed,metal,k*4.697,3.037+j*.859,1.642,.047,.055,2)
const relay=group(yard,0,0,1.72)
box(relay,royal,0,.213,-.14,11.543,.512,2.059,.168)
for(let q of [-1,1])box(relay,honey,0,.301,q*.964-.11,11.482,.142,.081,.038)
const roleColors=[blue,red,mint]
for(let i=0;i<3;i++){
 const x=(i-1)*3.53,m=roleColors[i],a=group(relay,x,.431,0)
 cyl(a,deep,0,.027,0,1.208,.134)
 cyl(a,m,0,.143,0,1.062,.17)
 tor(a,milk,0,.203,0,1.02,.031,true)
 box(a,m,0,-.064,1.045,3.151,.679,.533,.162)
 box(a,deep,0,-.028,1.284,2.913,.521,.159,.071)
 sign(a,0,-.02,1.37,2.41,.377,['GAMEPLAY','ART','UI'][i])
 let head=pivot(a,0,1.573,-.147)
 crew.push(head)
 for(let k of [-1,1]){
  box(a,m,k*.392,.389,.13,.604,.34,.684,.147)
  cyl(a,navy,k*.369,.559,0,.131,.41)
  cyl(head,honey,k*.846,.019,-.002,.252,.201,1)
  cyl(head,navy,k*.962,.019,-.002,.141,.061,1)
  ball(a,metal,.641*k,1.031,0,.315)
  strut(a,m,[.671*k,1.044,0],[.79*k,.782,.393],.129)
  ball(a,white,.795*k,.765,.445,.382)
 }
 box(a,milk,0,.884,0,1.196,.662,.779,.226)
 box(a,m,0,.895,.357,.844,.423,.182,.088)
 for(let n=0;n<3;n++)box(a,n===i?honey:navy,(n-1)*.204,.897,.452,.104,.169,.045,.017)
 box(head,m,0,0,0,1.681,1.017,1.1,.399)
 box(head,white,0,0,.387,1.558,.902,.469,.223)
 box(head,black,0,0,.514,1.398,.743,.347,.171)
 const eyes=[]
 for(let k of [-1,1]){
  const pupil=object(head,sphere,lit,.268*k,.039,.696,.144,.291,.108)
  eyes.push(pupil)
 }
 lights.push(eyes)
 cyl(head,metal,0,.609,0,.029,.267);ball(head,honey,0,.782,0,.19)
 if(i===1){
  ball(head,redD,-.186,.48,0,1.478,.324,1.07)
  ball(head,red,-.241,.616,0,.25,.13,.28)
 }else if(i===0)box(head,blue,0,.425,.351,1.681,.138,1.018,.063)
 else for(let j of [-1,1])tor(head,mint,j*.304,.021,.694,.218,.025)
 const delta=i===0?.147:i===2?-.148:0
 head.rotation.y=delta
}
for(let i=0;i<4;i++){
 let x=54.755+i*.718
 crate(yard,x-61.993,0,.083,.72,[yellow,red,blue,milk][i],.094*i)
}
for(let i=0;i<3;i++)crate(yard,6.499,.603*i,1.014,.596,[red,yellow,blue][i],.27*i)
const checkpoint=pivot(yard,0,2.033,1.33)
box(checkpoint,redD,0,0,0,4.647,.819,.484,.15)
box(checkpoint,red,0,0,.21,4.558,.756,.168,.082)
sign(checkpoint,0,.005,.305,4.056,.467,'RECHECK THE UI')
for(let s of [-1,1])ball(checkpoint,honey,s*2.36,0,.134,.261)
const flagGear=[]
for(let i=0;i<2;i++){
 const a=pivot(yard,5.922+i*.987,1.28-i*.148,.827)
 flagGear.push(a)
 cyl(a,blue,0,0,0,.43,.238,2)
 for(let n=0;n<10;n++)box(a,yellow,.47*Math.cos(n*Q/10),.47*Math.sin(n*Q/10),0,.213,.134,.19,.023,0,0,n*Q/10)
 cyl(a,white,0,0,.138,.291,.073,2)
 cyl(a,metal,0,0,.219,.142,.121,2)
}
const gantry=group(root,53.42,1.498,-4.662)
for(let i=0;i<12;i++)cyl(gantry,milk,(i-5.5)*.344,.877,0,.164,1.281,2)
for(let j of [-1,1])box(gantry,red,0,.719,j*.682,4.173,.354,.189,.084)
for(let j of [-1,1])box(gantry,deep,j*1.509,.372,0,.177,.759,1.616,.044)
const transfer=pivot(gantry)
crate(transfer,0,0,0,.798,yellow)


// Mini golf. The photo sits on the course beside a moving windmill.
const millIsland=island(71.865,-5.003,2.616,1.24,false)
const mill=group(millIsland,-.149,0,-.379)
cyl(mill,milk,0,1.981,0,1.721,3.962,0,1.007,48)
cyl(mill,red,0,.315,0,1.747,.58,0,1.681,48)
tor(mill,wood,0,.651,0,1.632,.084,true)
cyl(mill,blue,0,4.023,0,1.498,.264)
ball(mill,blue,0,4.016,0,2.997,2.553,2.997)
ball(mill,metal,0,5.388,0,.285)
for(let i=0;i<5;i++){
 let a=group(mill);a.rotation.y=Q*i/5
 box(a,deep,0,1.028,1.539,.684,1.504,.188,.091,.183)
 ball(a,deep,0,1.762,1.394,.687,.637,.179)
 box(a,wood,0,1.048,1.614,.53,1.484,.111,.041,.176)
 ball(a,metal,.154,1.181,1.668,.071)
}
const vanes=pivot(mill,0,3.969,1.588)
cyl(vanes,navy,0,0,-.336,.275,1.04,2)
cyl(vanes,red,0,0,.028,.509,.433,2)
cyl(vanes,yellow,0,0,.273,.28,.164,2)
for(let i=0;i<4;i++){
 const a=group(vanes);a.rotation.z=H*i
 box(a,gold,0,1.668,0,.158,2.684,.199,.041)
 for(let j of [-1,1])box(a,yellow,.33*j,2.044,0,.114,2.517,.208,.031)
 for(let j=0;j<6;j++)box(a,honey,0,.894+j*.473,0,.727,.096,.169,.027)
}
for(let j=0;j<5;j++)bush(millIsland,-2.133+.944*j,0,1.031+(j===0?-.774:.29),.442,sage,true)
const course=group(root,76.819,0,-4.813)
const oval=(m,y,w,h,d)=>{const q=group(course,0,y,0);q.scale.set(w,1,d);cyl(q,m,0,0,0,1,h,0,1,84)}
pool(course,0,.012,0,16.46,10.56)
oval(wood,.619,6.467,1.24,3.544)
oval(maple,1.171,6.62,.293,3.611)
oval(sage,1.319,6.489,.148,3.483)
const photo=group(course,.689,4.617,-.793);photo.rotation.set(-.106,-.124,.072)
box(photo,maple,0,0,-.105,7.611,5.583,.393,.183)
box(photo,white,0,0,.079,7.578,5.529,.223,.109)
mural(photo,0,.237,.196,7.271,4.844,.089,golfTex)
sign(photo,0,-2.441,.201,6.451,.389,'Mini Golf     /     Roblox     /     5 courses','#142653',840)
for(let j of [-1,1])box(course,wood,j*2.164+.646,1.95,-.994,.278,1.126,.659,.083)
const lane=[[-5.03,.489],[-3.72,1.727],[-1.04,2.144],[1.263,2.08],[3.349,1.899],[4.92,.97],[5.285,-.518]]
const putt=new T.CatmullRomCurve3(lane.map(([x,z])=>V(x,1.582,z)))
const edgeA=[],edgeB=[]
for(let i=0;i<53;i++){
 let c=putt.getPointAt(i/52),f=putt.getTangentAt(i/52)
 const angle=Math.atan2(-f.z,f.x)
 box(course,i%6===0?field:greens[3],c.x,1.469,c.z,.363,.17,1.774,.036,0,angle)
 for(let side of [-1,1]){
  const x=c.x-f.z*.891*side,z=c.z+f.x*.891*side
  ;(side<0?edgeA:edgeB).push([x,1.629,z])
 }
}
for(let e of [edgeA,edgeB])tube(course,maple,e,.082,78)
cyl(course,deep,5.283,1.566,-.517,.271,.032)
tor(course,white,5.283,1.591,-.517,.271,.036,true)
cyl(course,white,5.484,2.732,-.77,.046,2.31)
cyl(course,red,5.484,2.79,-.77,.048,.434)
ball(course,honey,5.484,3.9,-.77,.193)
const pennant=new T.Shape()
pennant.moveTo(0,0);pennant.lineTo(1.164,-.377);pennant.lineTo(0,-.799);pennant.closePath()
extr(course,red,pennant,5.49,3.79,-.77,.074)
const puttBall=pivot(course),puttShadow=pivot(course)
ball(puttBall,white,0,0,0,.433)
pool(puttShadow,0,0,0,.81,.656)
for(let i=0;i<3;i++)tree(course,-3.131+.995*i,1.356,-2.136,.967,i!==1)
for(let k=0;k<5;k++)bush(course,-1.441+k*1.118,1.413,-.055,.419,k%2?field:sage,true)
for(let x of [67,72,77,96,100])addCloud(x,7+rand()*1.912,-17-rand()*4,.8+rand()*.34)
// The blue aqueduct meanders behind the lighthouse, out of sight beyond the bend.
const upper=new T.CatmullRomCurve3([
 V(1.772,1.658,.667),V(1.57,1.893,-3.623),V(.823,2.18,-6.63),V(-.389,2.343,-9.83),
 V(-3.258,2.769,-11.909),V(-5.456,3.056,-14.47),V(-4.92,3.406,-17.765),V(-.875,3.982,-20.033),V(1.317,4.802,-24.681),V(-.465,5.427,-28.724),V(-8.64,5.27,-35.94),V(-6.817,5.01,-45)
])
for(let index of [0,92]){
 const viaduct=group(root,index,0,0),num=226
 const cascade=group(viaduct,1.771,1.658,.662);cascade.rotation.y=.056
 box(cascade,sky,0,-.232,.108,2.071,.494,.328,.158)
 for(let i=0;i<28;i++){
   const x=-1.01+i*.074
   const h=.467+.067*Math.cos(i)
   box(cascade,i%6===0?milk:i%3===1?blue:sky,x,-.239,.233,.078,h,.116,.036,-.17)
   ball(cascade,i%5?white:sky,x,-.424,.367+rand()*.129,.163+rand()*.153,.116+rand()*.128,.262)
 }
 for(let j of [-1,1])box(cascade,blue,j*1.13,-.192,.033,.17,.675,.209,.056)
 const frameAt=t=>{const pos=upper.getPointAt(t),dir=upper.getTangentAt(t);return [pos,vAxis(dir)]}
 function vAxis(d){return V(-d.z,0,d.x).normalize()}
 function strip(x1,x2,y1,y2,m){
  let points=[],uv=[],ix=[]
  for(let i=0;i<=num;i++){
   const [c,d]=frameAt(i/num)
   for(let j=0;j<2;j++){
    const point=c.clone().addScaledVector(d,j?x2:x1)
    points.push(point.x,point.y+(j?y2:y1),point.z)
    uv.push(i*.23,j)
   }
   const k=i*2;if(i)ix.push(k-2,k,k-1,k,k+1,k-1)
  }
  let o=new T.BufferGeometry()
  o.setAttribute('position',new T.Float32BufferAttribute(points,3));o.setAttribute('uv',new T.Float32BufferAttribute(uv,2));o.setIndex(ix);o.computeVertexNormals()
  m.side=T.DoubleSide
  object(viaduct,o,m,0,0,0,1,1,1,0,0,0,m!==waterM)
 }
 strip(-1.063,1.063,0,0,waterM)
 for(let s of [-1,1]){
  strip(s*1.047,s*1.204,.146,.146,blue)
  strip(s*1.211,s*1.211,-.411,.139,blue)
  strip(s*1.063,s*1.063,-.099,.143,royal)
  strip(s*1.178,s*1.178,-.675,-.377,milk)
 }
 for(let j=0;j<20;j++){
  const [a]=frameAt(j/20),[b]=frameAt((j+1)/20),w=a.distanceTo(b)
  const p=a.clone().lerp(b,.5),g=group(viaduct,p.x,0,p.z)
  g.rotation.y=-Math.atan2(b.z-a.z,b.x-a.x)
  const h=Math.max(.961,p.y-.494)
  const geoArc=new T.ExtrudeGeometry(archShape(w+.051,h),{depth:2.279,bevelSize:.021,bevelThickness:.024,bevelSegments:2,curveSegments:20})
  geoArc.translate(0,0,-1.139)
  add(g,geoArc,milk,0,.014,0)
  for(let s of [-1,1]){
   const points=[]
   for(let k=0;k<=24;k++){let t=P*k/24;points.push([w*.317*Math.cos(t),h*.161+h*.635*Math.sin(t)+.02,s*1.134])}
   tube(g,red,points,.041,24)
  }
  box(g,red,-w*.502,h*.078,0,w*.411,h*.156,2.362,.045)
  pool(g,0,0,0,w*2,3.683)
 }
}
bake()

// Finishing pass: small contact shadows and miniature lens blur from actual scene depth.
const target=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),samples:mobileGpu?2:4})
target.texture.colorSpace=T.LinearSRGBColorSpace
const post=new T.Scene(),sampleCam=new T.OrthographicCamera(-1,1,1,-1,0,1)
const uni={img:{value:target.texture},dep:{value:target.depthTexture},res:{value:new T.Vector2()},focal:{value:10},blur:{value:1}}
const matPost=new T.ShaderMaterial({uniforms:uni,depthWrite:false,depthTest:false,
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
 fragmentShader:`
 varying vec2 v;
 uniform vec2 res;
 uniform float focal,blur;
 uniform sampler2D img,dep;
 float Z(vec2 a){return .13*142./(142.-(142.-.13)*texture2D(dep,a).x);}
 void main(){
  float z=Z(v);
  vec3 color=texture2D(img,v).rgb;
  float h=length(vec2(dFdx(z),dFdy(z)));
  float phi=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 dir=vec2(sin(phi),cos(phi));
  mat2 turn=mat2(-.737369,.67549,-.67549,-.737369);
  float occlusion=0.;
  float radius=max(0.,abs(1.-focal/max(.05,z))-.205);
  float coc=min(6.8,radius*7.)*blur*min(res.x/1170.,1.42);
  vec3 acc=color*2.;float sum=2.;
  for(int i=0;i<14;i++){
   dir=turn*dir;
   float f=(float(i)+.44)/14.;
   float b=.009+.385*f*f;
   vec2 r=dir*b*res.y/(z*res);
   float a1=z-Z(v+r),a2=z-Z(v-r);
   float eq=smoothstep(.03,.38,(a1+a2)/b);
   occlusion+=eq*(smoothstep(.043,.32,a1/b)*(1.-smoothstep(.12,.86,a1))+smoothstep(.043,.32,a2/b)*(1.-smoothstep(.12,.86,a2)));
   if(coc>.21){
     vec2 q=v+dir*coc*sqrt(f)/res;
     float wt=smoothstep(-1.05,-.32,Z(q)-z);
     acc+=texture2D(img,q).rgb*wt;sum+=wt;
   }
  }
  color=acc/sum;
  float ao=1.-min(.64,.052*occlusion);
  color*=vec3(ao,.99*ao*ao*.22+.78*ao,ao*ao*.34+.66*ao);
  color=pow(max(vec3(.0),color),vec3(1.007,1.02,1.018));
  color=mix(vec3(dot(color,vec3(.21,.72,.07))),color,1.029);
  color*=1.-.073*dot(v-.5,v-.5);
  color+=.009*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`})
post.add(new T.Mesh(new T.PlaneGeometry(2,2),matPost))
let portrait=false,quality=1
function resize(){
 const width=canvas.clientWidth||innerWidth,height=canvas.clientHeight||innerHeight
 portrait=width/height<.97
 const density=Math.min(devicePixelRatio,mobileGpu?1.86:2,Math.sqrt((mobileGpu?1024000:2350000)/(width*height)))
 const s=density*quality
 if(canvas.width===Math.round(width*s)&&canvas.height===Math.round(height*s))return
 renderer.setSize(Math.round(width*s),Math.round(height*s),false)
 target.setSize(canvas.width,canvas.height);uni.res.value.set(canvas.width,canvas.height)
}
resize()
// Time, camera XYZ, gaze XYZ, horizontal composition, field of view, portrait field of view.
const stops=[
 [0, 3.1,9.1,11.3, -2.61,3.589,-3.364, .239,41.38,61],
 [2, 2.48,8.195,11.88, -2.151,3.425,-2.648,.218,40.66,62],
 [3.56, -.948,4.65,9.457, 1.767,2.343,2.786,.023,43,68],
 [5.05, 3.351,7.898,9.527, 6.398,3.941,-2.607,.036,43,62],
 [6.38, 7.79,6.53,8.078, 8.248,4.826,-4.59,.135,37.8,57],
 [8.15, 10.475,5.18,7.521, 8.762,4.759,-4.49,.117,37.45,56],
 [9.117, 12.03,4.372,6.097, 11.417,4.72,-5.146,.097,42.6,64],
 [10.16,14.362,4.877,6.584, 13.239,4.782,-5.316,.151,37.194,57],
 [11.53,15.706,5.216,6.588,14.122,4.778,-5.191,.147,38.344,57],
 [12.93,17.042,6.105,6.962,18.369,4.751,-4.64,.153,39,58],
 [14.35,19.089,5.509,7.671,18.939,4.821,-4.584,.141,37.04,56],
 [15.778,21.028,6.086,10.167, 22.029,3.75,1.167,.017,47,64],
 [16.94,23.155,8.984,10.694,27.201,4.231,-2.154,.082,43,79],
 [18.527,29.653,8.376,13.653,30.777,4.804,-4.081,.176,41.493,78],
 [20.07,31.887,7.967,13.384,30.845,4.874,-4.041,.172,41.58,77],
 [21.962,30.463,8.59,5.28,27.078,6.773,-5.487,.146,34.8,62],
 [22.956,30.855,8.46,4.74,27.443,6.66,-5.432,.148,34.7,62],
 [24.724,35.091,5.667,4.73,36.567,3.348,-1.625,.016,42.6,69],
 [26.129,39.642,6.072,5.795,40.499,5.167,-3.419,-.016,41.26,68],
 [27.54,43.125,6.573,8.275,45.663,4.916,-4.158,-.137,42,78],
 [28.67,45.871,5.661,8.67,46.296,4.873,-4.105,-.191,37.382,77.64],
 [31.73,47.325,5.045,8.921,46.282,4.854,-4.091,-.189,37.148,77.434],
 [34.07,51.134,9.746,13.461,44.206,3.446,-2.149,-.091,40,76],
 [35.124,52.434,10.453,13.88,45.41,3.163,-1.39,-.086,41,76],
 [36.67,54.32,6.663,9.073,54.232,3.094,-1.721,.004,46,74],
 [38.11,57.81,5.236,9.873,61.623,4.253,-3.575,.133,44,89],
 [39.642,61.166,6.791,9.664,61.983,4.58,-3.439,.189,44.05,86],
 [41.35,63.034,6.938,9.815,61.98,4.721,-3.301,.182,44.03,86],
 [42.71,64.73,6.786,10.596,62.018,6.33,-4.261,.171,40.77,79],
 [44.88,65.283,7.068,10.316,62.041,6.257,-4.192,.173,40.89,79],
 [46.27,68.66,8.973,11.278,70.303,4.515,-4.16,.004,43,71],
 [47.67,72.672,7.018,8.753,76.183,4.325,-4.868,-.148,38.7,74],
 [49.9,76.523,5.854,7.358,77.361,4.597,-5.413,-.162,37.483,71],
 [51.186,78.955,4.958,7.247,77.67,4.181,-4.897,-.148,37.4,72],
 [52.65,79.139,4.224,2.173,79.831,1.914,-2.743,-.017,42.4,76],
 [54.278,81.277,3.662,1.136,82.027,2.251,-4.859,.141,36.036,64],
 [55.49,82.412,4.568,3.964,82.329,2.179,-4.95,.164,35.7,68],
 [56.576,83.364,7.023,9.349,85.144,2.981,1.348,.011,48.44,73],
 [58.226,87.855,8.777,12.983,88.653,3.537,-2.718,.22,41.53,67],
 [60.815,90.342,8.337,12.141,88.975,3.481,-3.039,.235,41,64],
 [64,94.612,9.752,12.774,89.308,3.475,-2.85,.239,41.332,65]
]
const duration=stops.at(-1)[0]
function spline(rows,t){
 let i=0
 while(i<rows.length-2&&rows[i+1][0]<t)i++
 let a=rows[i],b=rows[i+1],d=b[0]-a[0],u=clamp((t-a[0])/d)
 function slope(k,j){
  if(k<=0||k>=rows.length-1)return 0
  let x=rows[k],l=rows[k-1],r=rows[k+1]
  const L=(x[j]-l[j])/(x[0]-l[0]),R=(r[j]-x[j])/(r[0]-x[0])
  return L*R<=0?0:2*L*R/(L+R)
 }
 return a.map((v,j)=>mix(v,b[j],u*u*(3-2*u))+d*u*(1-u)*(slope(i,j)*(1-u)-slope(i+1,j)*u))
}
const tugPath=[[0,-3.34],[2,-.242],[3.6,1.826],[5.98,6.8],[9,11.2],[13.96,18.036],[15.73,22.134],[20,30.452],[24.3,36.29],[28.2,42.44],[35.5,50.314],[38,55.98],[39.65,57.327],[42,59.042],[45.5,66.38],[49,74.14],[53.2,79.26],[55.78,83.45],[58,86.4],[61,88.894],[64,90.73]]
function act(t,s){
 const bx=spline(tugPath,t)[1]
 let dy=Math.atan(slope(bx))
 boat.position.set(bx,waterY+.058+.034*Math.cos(2.971*s),river(bx))
 boat.rotation.set(.043*Math.sin(s*2),-dy,.031*Math.cos(s*2.506),'YXZ')
 waterM.uniforms.boat.value.copy(boat.position);waterM.uniforms.t.value=s
 buoys.forEach((b,i)=>{b.position.y=waterY+.046*Math.sin(i+s*2.4);b.rotation.z=.139*Math.cos(s*1.9+i)})
 foam.forEach((p,i)=>{
  let u=(i*.133+s*.69)%1,sz=(1-u)*(.139+.084*Math.sin(i))
  p.position.set(.816-2.74*u,-.037+Math.sin(i+s*5)*.026,(i%2?1:-1)*(.573+.6*u+.075*Math.sin(i*62.3)))
  p.scale.set(sz*1.67,sz*.654,sz)
 })
 puffs.forEach((p,i)=>{
  let u=(i*.25+s*.544)%1
  p.position.set(-.672-1.035*u*u,1.761+1.345*u,.094*Math.sin(u*6.5))
  const puff=1-step(4.3,5.8,t)+.8*step(14.872,15.57,t)*(1-step(16.69,17.58,t))+.91*step(32.53,34.29,t)*(1-step(36.07,37.19,t))+.91*step(53.2,55.19,t);p.visible=puff>.001;p.scale.setScalar(puff*(Math.sin(Math.pow(u,1.44)*P)*.38+.081*(1-u)))
 })
 parcels.forEach(({g,y},i)=>{g.position.y=y+.159*Math.sin(s*2+i);g.rotation.z=.074*Math.cos(2*s+i)})
 spool.rotation.z=-1.35*s;filmMap.offset.x=-.147*s
 wheels.forEach((g,i)=>g.rotation.z=-(i?.93:1.29)*s)
 flags.position.x=1.035+.078*Math.sin(s*5)
 const level=step(16.935,19.639,t),focus=mix(55,2.34,step(19.544,21.558,t))
 bars.forEach(({g,len},j)=>{
  let rise=step(16.06+j*.035,16.93+j*.035,t),pulse=1-step(0,3,Math.abs(focus-j))
  g.scale.y=.119+.881*rise+.083*pulse*level
 })
 chase.visible=t>18.997
 const pos=focus/(total-1),len=.17+row[Math.round(pos*1080)]*3.07
 chase.position.set((pos-.5)*12.92,1.93+len,1.389)
 vanes.rotation.z=-.49*s+.21
 crew.forEach((head,i)=>{
  head.rotation.y=(1-i)*.221+.221*Math.sin(s*1.88+i)
  head.rotation.x=-.067+.078*Math.sin(i*1.89+s*1.758)
  head.position.y=1.573+.036*Math.cos(s*3.17+i)
  const blink=Math.abs(Math.sin(s*1.17+i*1.152))<.081
  lights[i].forEach(v=>v.scale.y=blink?.036:.291)
 })
 flagGear.forEach((g,i)=>g.rotation.z=(i?1:-1)*s*.96)
 const alert=step(41.666,42.184,t)
 checkpoint.scale.setScalar(.001+.999*alert);checkpoint.position.y=2.972+.206*alert;checkpoint.visible=alert>.002
 transfer.position.set(mix(-1.71,1.639,step(34.809,38.376,t)),1.036,0)
 const jolt=clamp((t-50.19)/4.31),along=1-Math.pow(1-jolt,1.266)
 const pt=putt.getPointAt(along),fall=step(54.483,54.835,t)
 puttBall.position.copy(pt);puttBall.position.y+=.194-.452*fall
 puttShadow.position.copy(pt);puttShadow.position.y=1.569
 puttShadow.visible=fall<.5;puttBall.visible=fall<.58
 const cobalt=step(15.927,17.916,t)*step(25.07,22.514,t)
 scene.background.set(0xffecd2).lerp(nightBlue,cobalt);scene.fog.color.copy(scene.background)
 ground.color.set(0xf7d6bb).lerp(nightBlue,cobalt)

 const [_,x,y,z,u,v,k,shift,f,fp]=spline(stops,t)
 cam.position.set(x,y,z);cam.lookAt(u,v,k)
 const shadowX=Math.round(u*140)*.00714285714286
 sun.position.set(shadowX-14,24,13);sun.target.position.set(shadowX,0,-2)
 const ww=canvas.width,hh=canvas.height,aspect=ww/hh
 cam.fov=portrait?2*Math.atan(Math.tan(fp*P/360)*Math.max(.97,.494/aspect))*180/P:2*Math.atan(Math.tan(f*P/360)*Math.max(1,Math.min(1.659,1.757/aspect)))*180/P
 const offset=portrait?-.112-.022*(1-step(2.5,4.07,t)):0
 cam.setViewOffset(ww,hh,portrait?0:-shift*ww,offset===0?0:-offset*hh,ww,hh)
 uni.focal.value=cam.position.distanceTo(V(u,v,k))
 uni.blur.value=portrait?.76:.94
 renderer.setRenderTarget(target);renderer.render(scene,cam);renderer.setRenderTarget(null);renderer.render(post,sampleCam)
}


// Only the cabinets near the lens decode video. Pausing the camera leaves the
// selected game running. The two Ad Studio surfaces share one video clock.
const ranges=[[3.05,9.82,1.46],[7.9,13.71,1.09],[11.45,16.79,2.26],[26.39,34.18,.134]]
function syncMedia(t,active=true){
 for(let c of clips){
  const [a,b,at]=ranges[c.id],v=c.v
  const on=active&&t>a&&t<b
  if(on&&!c.on){
   c.on=true
   if(v.readyState>=1)v.currentTime=at
   else v.onloadedmetadata=()=>{v.currentTime=at}
   v.play().catch(()=>{c.on=false})
  }else if(!on&&c.on){v.pause();c.on=false}
  // Keep the neighboring cabinets populated when moving in either direction.
  const map=v.readyState>1&&t>a-.8&&t<b+1?c.tex:c.img
  for(const material of c.materials)if(material.map!==map)material.map=map
 }
}
function setQuality(q){
 if(q===quality)return
 quality=q
 resize()
}
return {draw:act,resize,syncMedia,setQuality}
}
