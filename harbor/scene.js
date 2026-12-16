// Single continuous tabletop scene, with time in seconds along the camera path.
async function createHarbor(THREE){
const pressureShot='../art/pressureglass-taskkeel-0.webp',golfShot='../art/mini-golf-0.webp'
const media=['aqua-jam','color-block-rush','lift-off','handover','pack-it-shut','float-out','paint-by-logic'].map((name,i)=>({
 movie:i===0?'assets/aqua-loop.mp4':(i>=3?'assets/':'../art/')+name+'.mp4'+(i>3?'?v=9':''),
 still:i===3?'assets/jelly.webp':'assets/'+name+'.webp'+(i>3?'?v=9':'')
}))
const row=[0.2653,0.2735,0.2735,0.2776,0.2816,0.2816,0.2816,0.2816,0.2857,0.2939,0.2939,0.2939,0.2939,0.302,0.3061,0.3143,0.3224,0.3347,0.3388,0.3388,0.3429,0.3429,0.3429,0.3429,0.3388,0.3388,0.3429,0.351,0.3551,0.3633,0.3714,0.3796,0.3837,0.3918,0.3959,0.4041,0.4082,0.4122,0.4122,0.4163,0.4163,0.4245,0.4245,0.4327,0.4367,0.4408,0.4449,0.4449,0.449,0.4531,0.4571,0.4612,0.4612,0.4612,0.4612,0.4612,0.4653,0.4653,0.4694,0.4735,0.4735,0.4776,0.4816,0.4939,0.498,0.498,0.4939,0.4939,0.498,0.498,0.498,0.498,0.498,0.4898,0.4898,0.4857,0.4857,0.4898,0.4939,0.498,0.498,0.5061,0.5102,0.5143,0.5184,0.5224,0.5265,0.5265,0.5306,0.5306,0.5306,0.5347,0.5347,0.5347,0.5388,0.5429,0.5469,0.5551,0.5551,0.5592,0.5633,0.5633,0.5673,0.5714,0.5755,0.5796,0.5755,0.5755,0.5755,0.5796,0.5796,0.5837,0.5878,0.5878,0.5918,0.5959,0.5959,0.6,0.6041,0.6082,0.6082,0.6122,0.6163,0.6245,0.6245,0.6245,0.6245,0.6245,0.6286,0.6286,0.6286,0.6327,0.6327,0.6327,0.6327,0.6286,0.6286,0.6286,0.6286,0.6286,0.6286,0.6327,0.6327,0.6367,0.6327,0.6327,0.6327,0.6327,0.6327,0.6367,0.6449,0.649,0.6449,0.6408,0.6367,0.6367,0.6367,0.6408,0.6449,0.6449,0.6449,0.6408,0.6367,0.6367,0.6367,0.6408,0.6408,0.6408,0.6408,0.6408,0.6408,0.6449,0.6449,0.6449,0.649,0.649,0.649,0.6449,0.6449,0.6408,0.6408,0.6408,0.6408,0.6408,0.6408,0.6449,0.6449,0.6449,0.6449,0.6408,0.6408,0.6367,0.6408,0.6449,0.649,0.649,0.6531,0.6531,0.6531,0.6531,0.6531,0.6612,0.6653,0.6694,0.6653,0.6653,0.6612,0.6571,0.6531,0.6531,0.6571,0.6571,0.6612,0.6612,0.6571,0.6531,0.6531,0.6571,0.6612,0.6612,0.6612,0.6612,0.6612,0.6612,0.6612,0.6653,0.6653,0.6694,0.6653,0.6653,0.6612,0.6612,0.6653,0.6612,0.6612,0.6571,0.6571,0.6612,0.6612,0.6653,0.6694,0.6694,0.6653,0.6653,0.6694,0.6694,0.6735,0.6776,0.6776,0.6816,0.6857,0.6857,0.6857,0.6857,0.6857,0.6898,0.6898,0.6898,0.6898,0.6857,0.6857,0.6898,0.6939,0.702,0.7061,0.7143,0.7143,0.7143,0.7143,0.7102,0.7102,0.7061,0.7061,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7143,0.7143,0.7143,0.7102,0.7102,0.7143,0.7143,0.7184,0.7143,0.7184,0.7184,0.7224,0.7265,0.7224,0.7224,0.7224,0.7224,0.7184,0.7184,0.7184,0.7184,0.7143,0.7143,0.7143,0.7184,0.7184,0.7224,0.7224,0.7224,0.7184,0.7184,0.7184,0.7143,0.7143,0.7143,0.7102,0.7102,0.7102,0.7143,0.7143,0.7102,0.7102,0.7061,0.702,0.698,0.702,0.702,0.7061,0.7061,0.7102,0.7061,0.7061,0.7061,0.7061,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7143,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7061,0.7061,0.702,0.7102,0.7143,0.7184,0.7224,0.7265,0.7306,0.7347,0.7347,0.7347,0.7306,0.7265,0.7224,0.7224,0.7224,0.7224,0.7224,0.7184,0.7184,0.7224,0.7265,0.7265,0.7265,0.7265,0.7224,0.7224,0.7224,0.7184,0.7184,0.7184,0.7184,0.7143,0.7143,0.7143,0.7184,0.7224,0.7224,0.7224,0.7224,0.7224,0.7224,0.7224,0.7224,0.7224,0.7224,0.7224,0.7184,0.7224,0.7224,0.7265,0.7265,0.7265,0.7265,0.7265,0.7265,0.7265,0.7306,0.7306,0.7306,0.7306,0.7306,0.7347,0.7347,0.7347,0.7347,0.7388,0.7388,0.7429,0.751,0.7592,0.7592,0.7633,0.7633,0.7633,0.7633,0.7633,0.7633,0.7633,0.7673,0.7633,0.7633,0.7673,0.7714,0.7755,0.7796,0.7837,0.7878,0.7918,0.7918,0.7918,0.7918,0.7878,0.7878,0.7918,0.7959,0.7959,0.7959,0.7918,0.7959,0.7959,0.7918,0.7918,0.7918,0.7918,0.7959,0.8,0.8,0.7918,0.7878,0.7878,0.7918,0.7918,0.7918,0.7918,0.7918,0.7918,0.7918,0.7878,0.7878,0.7878,0.7837,0.7837,0.7796,0.7755,0.7755,0.7714,0.7673,0.7633,0.7551,0.751,0.7469,0.7469,0.7469,0.7429,0.7429,0.7388,0.7388,0.7388,0.7388,0.7347,0.7347,0.7265,0.7224,0.7184,0.7143,0.7102,0.7102,0.7102,0.7102,0.7102,0.7061,0.702,0.702,0.702,0.702,0.702,0.7061,0.7102,0.7184,0.7184,0.7184,0.7143,0.7061,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.702,0.698,0.6939,0.6939,0.6939,0.702,0.7061,0.7102,0.7143,0.7184,0.7184,0.7224,0.7224,0.7265,0.7265,0.7265,0.7265,0.7306,0.7388,0.7429,0.7469,0.751,0.7551,0.7592,0.7592,0.7592,0.7592,0.7551,0.7551,0.7551,0.7551,0.7551,0.7551,0.7551,0.7551,0.7551,0.7551,0.751,0.7469,0.7429,0.7429,0.7469,0.751,0.751,0.751,0.7551,0.7592,0.7592,0.7592,0.7592,0.7633,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7714,0.7755,0.7837,0.7878,0.7837,0.7837,0.7796,0.7755,0.7755,0.7714,0.7755,0.7755,0.7714,0.7714,0.7714,0.7714,0.7714,0.7714,0.7673,0.7633,0.7592,0.7551,0.751,0.751,0.7429,0.7429,0.7429,0.7429,0.7429,0.7429,0.7429,0.7429,0.751,0.751,0.7469,0.7429,0.7429,0.7469,0.751,0.7551,0.7592,0.7592,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7633,0.7633,0.7592,0.7592,0.7592,0.7592,0.7592,0.7592,0.7592,0.7633,0.7592,0.7551,0.7551,0.751,0.751,0.751,0.751,0.751,0.751,0.7551,0.7551,0.7551,0.751,0.751,0.7551,0.7592,0.7592,0.7673,0.7673,0.7673,0.7714,0.7714,0.7714,0.7755,0.7755,0.7755,0.7796,0.7755,0.7714,0.7714,0.7714,0.7755,0.7755,0.7755,0.7755,0.7755,0.7755,0.7714,0.7714,0.7673,0.7673,0.7673,0.7714,0.7673,0.7673,0.7673,0.7633,0.7633,0.7633,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7633,0.7592,0.7633,0.7673,0.7673,0.7673,0.7714,0.7714,0.7755,0.7755,0.7755,0.7714,0.7673,0.7714,0.7714,0.7714,0.7714,0.7714,0.7714,0.7714,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7673,0.7592,0.7592,0.7592,0.7592,0.7592,0.7592,0.7551,0.751,0.7469,0.7429,0.7388,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7306,0.7306,0.7306,0.7265,0.7265,0.7265,0.7224,0.7224,0.7224,0.7224,0.7184,0.7143,0.7102,0.7102,0.7143,0.7143,0.7143,0.7143,0.7184,0.7224,0.7224,0.7224,0.7224,0.7224,0.7184,0.7143,0.7102,0.7102,0.7102,0.7102,0.7102,0.7102,0.7061,0.702,0.7061,0.7061,0.7102,0.7061,0.7061,0.7061,0.7061,0.7061,0.7102,0.7102,0.7102,0.7143,0.7143,0.7184,0.7184,0.7184,0.7184,0.7102,0.7061,0.702,0.702,0.702,0.7102,0.7143,0.7143,0.7143,0.7184,0.7224,0.7224,0.7265,0.7306,0.7306,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7347,0.7306,0.7306,0.7265,0.7265,0.7265,0.7306,0.7306,0.7306,0.7306,0.7306,0.7306,0.7306,0.7347,0.7388,0.7429,0.751,0.7551,0.7551,0.7592,0.7633,0.7633,0.7592,0.7592,0.7592,0.7633,0.7673,0.7673,0.7714,0.7714,0.7673,0.7673,0.7673,0.7755,0.7755,0.7796,0.7837,0.7837,0.7796,0.7755,0.7714,0.7673,0.7633,0.7592,0.7592,0.7551,0.7592,0.7633,0.7673,0.7714,0.7755,0.7714,0.7714,0.7714,0.7755,0.7755,0.7755,0.7755,0.7796,0.7796,0.7796,0.7837,0.7837,0.7878,0.7918,0.7918,0.7959,0.8,0.8041,0.8082,0.8041,0.8041,0.8,0.8,0.7959,0.7959,0.7959,0.7959,0.7959,0.7959,0.7959,0.7959,0.7918,0.7918,0.7878,0.7755,0.7755,0.7755,0.7755,0.7796,0.7796,0.7796,0.7755,0.7755,0.7755,0.7796,0.7837,0.7878,0.7918,0.7918,0.7959,0.7959,0.7959,0.7959,0.7918,0.7918,0.7918,0.7918,0.7918,0.7918,0.7918,0.7878,0.7878,0.7878,0.7878,0.7878,0.7918,0.7959,0.7959,0.7918,0.7837,0.7755,0.7714,0.7714,0.7714,0.7714,0.7796,0.7837,0.7878,0.7918,0.7878,0.7837,0.7796,0.7796,0.7837,0.7837,0.7878,0.7878,0.7878,0.7878,0.7878,0.7878,0.7918,0.7918,0.7959,0.7959,0.7959,0.7918,0.7878,0.7918,0.7959,0.7959,0.7959,0.8,0.8,0.8,0.8041,0.8041,0.8082,0.8082,0.8082,0.8082,0.8082,0.8082,0.8122,0.8163,0.8204,0.8204,0.8245,0.8286,0.8286,0.8327,0.8327,0.8367,0.8367,0.8367,0.8408,0.8408,0.8408,0.8408,0.8408,0.8408,0.8367,0.8327,0.8327,0.8245,0.8204,0.8245,0.8286,0.8286,0.8286,0.8286,0.8245,0.8245,0.8204,0.8245,0.8286,0.8367,0.8449,0.849,0.849,0.8408,0.8367,0.8367,0.8367,0.8408,0.8367,0.8367,0.8327,0.8327,0.8327,0.8327,0.8327,0.8327,0.8327,0.8327,0.8286,0.8286,0.8286,0.8245,0.8204,0.8163,0.8122,0.8082,0.8082,0.8163,0.8163,0.8163,0.8122,0.8122,0.8082,0.8082,0.8082,0.8082,0.8122,0.8122,0.8163,0.8163,0.8163,0.8163,0.8163,0.8204,0.8245,0.8245,0.8245,0.8204,0.8204,0.8163,0.8163,0.8204,0.8245,0.8245,0.8245,0.8245]
const T=THREE,P=Math.PI,Q=P*2,H=P/2,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),step=(a,b,t)=>{let u=clamp((t-a)/(b-a));return u*u*(3-2*u)},mix=(a,b,t)=>a+(b-a)*t,V=(...a)=>new T.Vector3(...a)
// Fetch the six stills in parallel while the renderer and geometry are prepared.
const stills=new T.TextureLoader()
const skyReady=stills.loadAsync('assets/daylight.webp')
const posters=Promise.all([...media.map(s=>s.still),pressureShot,golfShot].map(url=>stills.loadAsync(url).then(m=>{
 m.colorSpace=T.SRGBColorSpace;m.anisotropy=8;return m
})))
const yieldFrame=()=>new Promise(resolve=>setTimeout(resolve,0))
let seed=643289
const rand=()=>((seed=seed*16807%2147483647)/2147483647)
const scene=new T.Scene(),cam=new T.PerspectiveCamera(40,1,.13,142),canvas=document.querySelector('#film')
// Size the canvas before WebGL allocates the first drawing buffer.
const mobileGpu=matchMedia('(pointer:coarse)').matches, shadowSize=mobileGpu?1536:3072
let portrait=false
function viewport(){
 const w=canvas.clientWidth||innerWidth,h=canvas.clientHeight||innerHeight
 portrait=w/h<.97
 const dpr=Math.min(devicePixelRatio,mobileGpu?1.86:2,Math.sqrt((mobileGpu?1024000:2350000)/(w*h)))
 return [Math.round(w*dpr),Math.round(h*dpr)]
}
;[canvas.width,canvas.height]=viewport()
await yieldFrame()
const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:false})
renderer.setClearColor(0xffedd3);renderer.outputColorSpace=T.SRGBColorSpace
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
scene.background=new T.Color(0xffecd2);scene.fog=new T.Fog(0xffedd6,19,61)
const root=new T.Group;scene.add(root)
const bl=new T.HemisphereLight(0xfffaff,0xffceae,1.122);scene.add(bl)
const sun=new T.DirectionalLight(0xffedd7,2.12);scene.add(sun,sun.target)
sun.position.set(6,29,13);sun.target.position.set(19,0,-2)
const sh=sun.shadow;Object.assign(sh.camera,{left:-21,right:21,bottom:-19,top:19,near:.4,far:85})
sh.mapSize.set(shadowSize,shadowSize);sh.normalBias=.016;sh.bias=-.00019;sh.camera.updateProjectionMatrix();sun.castShadow=true
// Quantize in the plane of the shadow camera. The light direction must
// stay constant even when the camera follows the tug along a diagonal.
const light=V(-14,24,15),lightZ=light.clone().normalize()
const lightX=V(0,1,0).cross(lightZ).normalize(),lightY=lightZ.clone().cross(lightX)
function followSun(x){
 const p=sun.target.position.set(x,0,-2)
 for(const [axis,size] of [[lightX,42],[lightY,38]]){
  const offset=p.dot(axis),pixel=size/shadowSize
  p.addScaledVector(axis,Math.round(offset/pixel)*pixel-offset)
 }
 sun.position.copy(p).add(light)
}
const rim=new T.DirectionalLight(0xfff9e9,1.048);rim.position.set(5,6,-8);scene.add(rim)
function texture(w,h,draw){
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;draw(cv.getContext('2d'),w,h)
 const t=new T.CanvasTexture(cv);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
await yieldFrame()
// Pre-filtered from the original studio lights once. No runtime PMREM
// convolution or half-float render passes on the visitor's first scroll.
const studio=await skyReady
studio.mapping=T.CubeUVReflectionMapping;studio.flipY=false;studio.colorSpace=T.SRGBColorSpace
studio.minFilter=T.LinearFilter;studio.generateMipmaps=false
scene.environment=studio;scene.environmentIntensity=.596
const mat=(col,rough=.39,metal=.02,more={})=>new T.MeshStandardMaterial({color:col,metalness:metal,roughness:rough,...more})
const simple=c=>new T.MeshBasicMaterial({color:c})
const milk=mat(0xffebd5),white=mat(0xfff9e7),blue=mat(0x095bd3,.3),deep=mat(0x11296c),royal=mat(0x103caa),mint=mat(0x039e98),sky=mat(0x4ac0ea)
const red=mat(0xd7230d,.306),redD=mat(0x98190a),tomato=mat(0xff5a2c),yellow=mat(0xffb703,.35),gold=mat(0xf29907,.277,.316),honey=mat(0xffd93e),metal=mat(0xf6a241,.233,.613)
const rubber=mat(0x252238,.56),navy=mat(0x10204c),black=mat(0x101931,.27),bark=mat(0x8c4421,.71),grass=mat(0x84b834,.79),field=mat(0x58a23c,.76),lit=simple(0xfff3ac)
const greens=[0x367934,0x589634,0x549f33,0x8fbe28,0x206139].map(c=>mat(c,.71))
const rocks=[0xeecaa0,0xffecd5,0xe7cfba,0xe2b894].map(c=>mat(c,.83))
await yieldFrame()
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
// Cull individual instances inside the large foliage batches. Bounds include
// the full footprint of each shadow, even if its caster is just offscreen.
const batches=[],frustum=new T.Frustum(),projection=new T.Matrix4()
function trackInstances(mesh,shape,transforms){
 const vertexCount=shape.index?.count??shape.attributes.position.count
 if(vertexCount*transforms.length<2500)return
 if(!shape.boundingBox)shape.computeBoundingBox()
 const items=transforms.map(matrix=>{
  const bounds=shape.boundingBox.clone().applyMatrix4(matrix)
  const y=Math.max(0,bounds.max.y)
  bounds.max.x+=14*y/24+.05;bounds.min.z-=15*y/24+.05
  return {matrix,bounds}
 })
 batches.push({mesh,items,order:new Int32Array(items.length).fill(-1)})
}
function cull(){
 cam.updateMatrixWorld()
 frustum.setFromProjectionMatrix(projection.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse))
 for(const {mesh,items,order} of batches){
  let count=0,changed=false
  for(let i=0;i<items.length;i++){
   const item=items[i]
   if(!frustum.intersectsBox(item.bounds))continue
   if(mesh.isInstancedMesh&&order[count]!==i){
    mesh.setMatrixAt(count,item.matrix)
    order[count]=i;changed=true
   }
   count++
  }
  if(changed)mesh.instanceMatrix.needsUpdate=true
  if(mesh.isInstancedMesh)mesh.count=count
  mesh.visible=count>0
 }
}
// Pack the painted parts of each little wooden figure into one indexed
// mesh per joint. A moving hand costs one draw including its sleeve and cuff.
const enamel=mat(0xffffff,.415,.025,{vertexColors:true})
const bud=new T.SphereGeometry(.5,8,6)
function painted(...args){
 const g=pivot(...args)
 g.userData.paint=[]
 return g
}
function packPainted(g){
 const parts=g.userData.paint
 let size=0,count=0
 for(const {shape} of parts){
  size+=shape.attributes.position.count
  count+=shape.index?.count??shape.attributes.position.count
 }
 const xyz=new Float32Array(size*3),normals=new Float32Array(size*3),colors=new Float32Array(size*3)
 const indices=size<65536?new Uint16Array(count):new Uint32Array(count)
 const p=V(),normal=new T.Matrix3(),geometry=new T.BufferGeometry()
 let start=0,j=0
 for(const {shape,color,mat} of parts){
  const a=shape.attributes,ix=shape.index
  normal.getNormalMatrix(mat)
  for(let i=0;i<a.position.count;i++){
   const base=(start+i)*3
   p.fromBufferAttribute(a.position,i).applyMatrix4(mat).toArray(xyz,base)
   p.fromBufferAttribute(a.normal,i).applyNormalMatrix(normal).toArray(normals,base)
   color.toArray(colors,base)
  }
  if(ix)for(let i=0;i<ix.count;i++)indices[j++]=start+ix.getX(i)
  else for(let i=0;i<a.position.count;i++)indices[j++]=start+i
  start+=a.position.count
 }
 geometry.setIndex(new T.BufferAttribute(indices,1))
 for(const [key,values] of [['position',xyz],['normal',normals],['color',colors]])geometry.setAttribute(key,new T.BufferAttribute(values,3))
 object(g,geometry,enamel,0,0,0)
 delete g.userData.paint
}
function bake(){
 // Fold stationary subassemblies into their local bay so props retain depth at grazing angles.
 const bins=new Map(),figures=new Set();root.updateMatrixWorld(true)
 for(let {g,m,cast,shape,parts} of savings.values()){
  let v=g;while(v!==root&&!v.userData.pivot)v=v.parent
  const local=v.matrixWorld.clone().invert().multiply(g.matrixWorld)
  for(let mat of parts){
   mat.premultiply(local)
   if(v.userData.paint){
    figures.add(v)
    const part=shape===bead&&mat.getMaxScaleOnAxis()<.136?bud:shape
    v.userData.paint.push({shape:part,color:m.color,mat})
    continue
   }
   let k=[shape.id,m.id,cast,v.id,v===root?Math.floor(mat.elements[12]/10):0].join('/')
   if(!bins.has(k))bins.set(k,{v,m,cast,shape,mm:[]});bins.get(k).mm.push(mat)
  }
 }
 for(let {v,m,cast,shape,mm} of bins.values()){
  let o=mm.length>1?new T.InstancedMesh(shape,m,mm.length):new T.Mesh(shape,m)
  if(mm.length>1){mm.forEach((v,i)=>o.setMatrixAt(i,v));o.computeBoundingSphere()}else o.matrix.copy(mm[0])
  o.matrixAutoUpdate=false;o.castShadow=cast;o.receiveShadow=true;v.add(o)
  if(v===root)trackInstances(o,shape,mm)
 }
 for(const g of figures)packPainted(g)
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
// Seven more arch spans accommodate a second row of three cabinets.
const extension=7*2.26
// Five new river arches between the film pier and the lifting bridge.
const testSpans=5,testLength=testSpans*2.26
const dockX=x=>x+(x>22?extension:0)+(x>53.2?testLength:0)
const testX=53.2+extension+testLength/2
const river=x=>{
 const local=x-extension*step(20.25,22.9+extension,x)-testLength*step(testX-testLength/2,testX+testLength/2,x)
 return mix(tide(local),tide(local-92),step(79,85,local))
}
const slope=x=>(river(x+.005)-river(x-.005))*100
function ribbon(offset,height,width,rise,material,water=false){
 const vertices=[],uv=[],ix=[],n=1478
 for(let i=0;i<=n;i++){
  const x=-26+(143+extension+testLength)*i/n,z=river(x)
  for(let j=0;j<2;j++){
   // Leave an actual inlet through the rear coping under both spillways.
   const dx=Math.min(Math.abs(x-1.772),Math.abs(x-dockX(93.772)))
   const cut=offset<0&&width<1&&!water ? .376*(1-step(.996,1.094,dx)):0
   vertices.push(x,height+rise*j-cut,z+offset+width*j);uv.push(x,j)
  }
  if(i){let a=i*2;ix.push(a-2,a-1,a,a-1,a+1,a)}
 }
 const o=new T.BufferGeometry()
 if(water)o.setAttribute('flow',new T.Float32BufferAttribute(new Float32Array(vertices.length/3),1))
 o.setAttribute('position',new T.Float32BufferAttribute(vertices,3));o.setAttribute('uv',new T.Float32BufferAttribute(uv,2));o.setIndex(ix);o.computeVertexNormals()
 material.side=T.DoubleSide
 let k=object(root,o,material,0,0,0,1,1,1,0,0,0,!water)
 return k
}
// World-space ripples travel along the current. Parts of the waves cluster into
// a refracted pattern on the riverbed, with a softer reflected sky above it.
// The local bow wave turns with the hull while the long wake travels
// in channel space, even where the river curves sharply.
const heading=new T.Vector2(1,0)
let lastWakeTime=-1
const waterM=new T.ShaderMaterial({
 uniforms:{t:{value:0},boat:{value:V()},heading:{value:heading},thrust:{value:.36},farMouth:{value:dockX(93.772)}},
 vertexShader:`
 attribute float flow;
 varying float stream;
 varying vec2 v;
 varying vec3 point;
 uniform float t;
 void main(){
   stream=flow;
   v=uv;
   point=(modelMatrix*vec4(position,1.)).xyz;
   float curve=clamp(-v.x,0.,1.);
   point.y+=.029*sin(curve*3.14159)*sin(v.y*46.+t*3.3+v.x*8.)*stream;
   gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
 }`,
 fragmentShader:`
 varying vec2 v;
 varying vec3 point;
 varying float stream;
 uniform float t;
 uniform vec3 boat;
 uniform vec2 heading;
 uniform float thrust;
 uniform float farMouth;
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
   float plunge=stream*smoothstep(-.12,.98,-v.x);
   float behind=boat.x-point.x;
   float trail=abs((v.y-.5)*3.25);
   float reach=(1.-stream)*smoothstep(-1.3,.65,behind)*(1.-smoothstep(2.2,5.3,behind));
   float crest=trail-.59-.18*behind;
   float froth=reach*(1.-smoothstep(.015,.22,abs(crest+d.x*.177)));
   d+=.24*reach*vec2(sin(crest*25.-t*3.66),cos(crest*18.-t*2.86));
   vec3 N=normalize(vec3(mix(d.x,d.y,stream)*.63,1.-plunge*.67,
                     mix(d.y*.76,d.x*.52,stream)+plunge));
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
   col=mix(col,vec3(.825,.936,.979),froth*(.33+.56*thrust));
   if(stream<.5&&abs(behind)<2.85){
    vec2 off=point.xz-boat.xz;
    vec2 local=vec2(dot(off,heading),dot(off,vec2(-heading.y,heading.x)));
    float bow=length(local*vec2(.681,1.039));
    float lap=bow-.841+.042*d.y+.03*sin(local.y*7.+t*2.7);
    float bowWave=(1.-smoothstep(.015,.123,abs(lap)))*smoothstep(-1.02,1.3,local.x);
    float ripple=(1.-smoothstep(.03,.63,abs(lap)))*smoothstep(.45,1.,sin(23.*lap-t*4.1+d.x));
    col=mix(col,vec3(.55,.93,1.),(.42+.39*thrust)*bowWave+.21*ripple);
   }
   // Carry the upper current over the curved lip. The crest, streaks and
   // spray all use the channel's coordinates rather than a waterfall decal.
   if(stream>.5){
    float flowTime=v.x+t*1.85;
    float thread=v.y*58.+.45*sin(flowTime*4.+v.y*20.)+.19*sin(t*5.+v.y*84.);
    float strands=.52+.27*sin(thread)+.21*sin(2.39*thread+v.x);
    float ribbons=smoothstep(.38,.938,strands+.12*sin(flowTime*8.));
    float lip=1.-smoothstep(-.36,.32,v.x);
    float streak=lip*smoothstep(.12,.95,ribbons+.23*sin(flowTime*8.+thread*.207));
    vec3 crest=mix(vec3(.012,.235,.58),vec3(.107,.756,.898),strands);
    col=mix(col,crest,lip*.67);
    col=mix(col,vec3(.78,.964,1.),.81*streak);
    col+=vec3(.09,.2,.23)*lip*(1.-smoothstep(.0,.088,bank));
    col=mix(col,vec3(.88,.98,1.),smoothstep(.68,1.,-v.x+.11*strands));
   }else{
    float dx=min(abs(point.x-1.772),abs(point.x-farMouth));
    if(dx<2.5&&v.y<.72){
     float across=max(0.,dx-.82);
     float dist=length(vec2(across,(v.y*3.28-.304)*.942));
     float noise=.047*sin(21.*p.x+3.*t)+.066*d.x;
     float frothy=1.-smoothstep(.132,.429,dist+noise);
     float ripple=sin((dist+noise)*21.-t*6.);
     float splash=(1.-smoothstep(.28,1.48,dist))*smoothstep(.35,.96,ripple);
     col=mix(col,vec3(.149,.807,.969),.47*splash+.22*frothy);
     col=mix(col,vec3(.91,.989,1.),frothy*(.75+.19*d.x)+.28*splash);
    }
   }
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
// Continuous apron covers the chord gaps between successive curved arches.
ribbon(-half-.086,.925,half*2+.172,0,milk)
for(const side of [-1,1])ribbon(side*(half+.085),.748,0,.199,milk)
function archShape(w,h){
 let a=new T.Shape(),r=w*.318,u=h*.16
 a.moveTo(-w/2,0);a.lineTo(-r,0);a.lineTo(-r,u);a.absellipse(0,u,r,h*.631,P,0,true);a.lineTo(r,0);a.lineTo(w/2,0);a.lineTo(w/2,h);a.lineTo(-w/2,h);a.closePath();return a
}
const archMesh=new T.ExtrudeGeometry(archShape(2.24,.91),{depth:1.9,bevelSize:.018,bevelThickness:.018,bevelSegments:2,curveSegments:16});archMesh.translate(0,0,-.95)
for(let n=-9;n<56+testSpans;n++){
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
 // Adjacent triangles in an icosahedron share the same displaced point,
 // normal and vertex colour. Index them once instead of shading six copies.
 const copy=new T.BufferGeometry(),index=[],unique=new Map(),used=[]
 for(let i=0;i<p.count;i++){
  const k=[p.getX(i),p.getY(i),p.getZ(i)].join(',')
  if(!unique.has(k)){unique.set(k,used.length);used.push(i)}
  index.push(unique.get(k))
 }
 for(const [name,src] of Object.entries(mesh.attributes)){
  const attr=new T.Float32BufferAttribute(new Float32Array(used.length*src.itemSize),src.itemSize)
  used.forEach((id,k)=>attr.copyAt(k,src,id))
  copy.setAttribute(name,attr)
 }
 copy.setIndex(index)
 return copy
}
const crowns=[]
for(let i=0;i<3;i++){crowns.push(crownGeometry(i));await yieldFrame()}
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
// Cut the door and windows into the cone itself. The opening width is
// measured across the chord so straight jambs stay straight on a taper.
const lanterns=[],taper=.115/.884,towerRadius=y=>1.233-y*taper
const entry={sill:0,spring:1.14,r:.371,n:1,angle:0}
const panes={sill:2.043,spring:2.746,r:.273,n:3,angle:.248}
function towerBand(i){
 return geo('wall'+i,()=>{
  const bottom=i*.884,top=bottom+.884
  const o=i<2?entry:panes
  const cuts=[bottom,top]
  if(o.sill>bottom&&o.sill<top)cuts.push(o.sill)
  for(let j=0;j<=16;j++){
   const y=o.spring+o.r*Math.sin(H*j/16)
   if(y>bottom&&y<top)cuts.push(y)
  }
  cuts.sort((a,b)=>a-b)
  const xyz=[],uv=[],normals=[],indices=[],n=Math.ceil(72/o.n)
  for(let j=1;j<cuts.length;j++){
   const active=cuts[j]>o.sill&&cuts[j-1]<o.spring+o.r
   for(let k=0;k<o.n;k++){
    const v=xyz.length/3
    for(const y of [cuts[j-1],cuts[j]]){
     const r=towerRadius(y),h=Math.max(0,y-o.spring)
     const halfGap=active?Math.asin(Math.sqrt(Math.max(0,o.r*o.r-h*h))/r):0
     for(let s=0;s<=n;s++){
      const a=o.angle+Q*k/o.n+halfGap+(Q/o.n-halfGap*2)*s/n
      xyz.push(r*Math.sin(a),y,r*Math.cos(a))
      normals.push(Math.sin(a),taper,Math.cos(a));uv.push(a/Q,y*.25)
      if(s<n&&y===cuts[j-1]){
       const l=v+s,u=l+n+1
       indices.push(l,l+1,u,u,l+1,u+1)
      }
     }
    }
   }
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(xyz,3))
  geometry.setAttribute('normal',new T.Float32BufferAttribute(normals,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  geometry.setIndex(indices);geometry.normalizeNormals()
  return geometry
 })
}
function archPanel(r,h,border=0){
 const p=new T.Shape()
 p.moveTo(-r,0);p.lineTo(-r,h);p.absarc(0,h,r,P,0,true);p.lineTo(r,0)
 if(border){
  const a=r-border
  p.lineTo(a,0);p.lineTo(a,h);p.absarc(0,h,a,0,P,false);p.lineTo(-a,0)
 }
 p.closePath();return p
}
function towerOpening(g,o,i){
 const door=o===entry,r=o.r,h=o.spring-o.sill
 const frame=group(g)
 frame.rotation.y=o.angle+i*Q/o.n
 const a=group(frame,0,o.sill,towerRadius(o.sill))
 // Incline the complete joinery with the outside face, including the glass.
 a.updateMatrix();a.matrixAutoUpdate=false;a.matrix.elements[6]=-taper
 extr(a,navy,archPanel(r+.102,h,.121),0,0,-.064,.227,.012)
 extr(a,door?maple:milk,archPanel(r+.084,h,.075),0,0,.053,.056,.012)
 extr(a,metal,archPanel(r+.012,h,.031),0,0,.042,.045,.005)
 if(door){
  extr(a,royal,archPanel(r,h),0,0,-.058,.079,.011)
  for(let j=-3;j<=3;j++){
   const x=j*.091,height=h+Math.sqrt(r*r-x*x)-.357
   box(a,blue,x,.323+height*.5,-.013,.084,height,.031,.01)
  }
  for(let y of [.528,1.026]){
   box(a,deep,-.24,y,.035,.184,.053,.036,.013)
   ball(a,metal,-.182,y,.056,.027)
  }
  cyl(a,metal,.207,.736,.058,.061,.057,2)
  ball(a,honey,.207,.734,.103,.088)
  cyl(a,metal,0,1.187,.043,.161,.052,2)
  cyl(a,deep,0,1.187,.078,.129,.033,2)
  cyl(a,sky,0,1.187,.097,.096,.009,2)
  for(let k=0;k<4;k++)ball(a,milk,.139*Math.cos(k*H),1.187+.139*Math.sin(k*H),.074,.021)
 }else{
  extr(a,deep,archPanel(r,h),0,0,-.162,.039,.012)
  extr(a,sky,archPanel(r-.022,h),0,.008,-.133,.016,.004)
  // Split the arched transom from two deep blue casements.
  for(let k of [-1,1]){
   box(a,blue,k*.127,.351,-.114,.223,.653,.026,.009)
   box(a,sky,k*.127,.529,-.096,.217,.284,.014,.005)
   box(a,white,k*.127-.027,.534,-.083,.034,.168,.008,.003,0,0,-.33)
   strut(a,navy,[0,h,-.071],[k*.179,h+.172,-.071],.018)
  }
  box(a,milk,0,h*.5,-.051,.041,h,.058,.009)
  for(let y of [.365,h])box(a,milk,0,y,-.049,.523,.047,.059,.009)
  box(a,navy,0,-.011,-.026,.828,.112,.317,.034)
  box(a,milk,0,.029,.031,.851,.073,.292,.021)
  box(a,metal,0,h+r+.061,.088,.098,.148,.063,.016)
 }
}
function buildLight(g){
 const kit=painted(g)
 for(let i=0;i<5;i++){
  add(g,towerBand(i),i%2?white:yellow,0,0,0)
 }
 towerOpening(kit,entry,0)
 for(let i=0;i<panes.n;i++)towerOpening(kit,panes,i)
 cyl(g,milk,0,.16,0,1.342,.32);tor(g,maple,0,.299,0,1.319,.051,true)
 pool(g,0,.032,0,3.48,3.21)
 box(kit,rocks[0],0,.159,1.33,.939,.306,.431,.042)
 box(kit,milk,0,.271,1.327,.961,.103,.464,.033)
 // Raised lip, railing and gallery supports.
 cyl(kit,navy,0,4.409,0,.789,.202,0,1.052,48)
 cyl(g,maple,0,4.552,0,1.089,.129,0,1.089,48)
 tor(kit,metal,0,4.604,0,1.072,.038,true)
 for(let j=0;j<8;j++){
  const b=group(kit);b.rotation.y=j*Q/8
  strut(b,navy,[0,4.038,.685],[0,4.468,1.017],.042)
  box(b,navy,0,5.22,.613,.061,1.199,.069,.013)
  for(let y of [4.831,5.668])cyl(b,metal,0,y,.613,.057,.083,0,.057,12)
 }
 for(let j=0;j<16;j++){
  const a=j*Q/16
  cyl(kit,metal,1.019*Math.sin(a),4.865,1.019*Math.cos(a),.021,.527,0,.021,10)
 }
 tor(kit,metal,0,5.127,0,1.021,.038,true)
 tor(kit,metal,0,4.855,0,1.021,.015,true)
 cyl(kit,navy,0,4.713,0,.702,.188,0,.702,32)
 tor(kit,honey,0,4.798,0,.664,.032,true)
 // Eight flat glass panels share the corners with the eight mullions.
 const glass=mat(0x84cedf,.149,.162,{transparent:true,opacity:.207,depthWrite:false})
 object(g,new T.CylinderGeometry(.614,.614,.921,8,1,true),glass,0,5.258,0,1,1,1,0,0,0,false)
 const lens=pivot(g,0,5.251,0)
 lanterns.push(lens)
 cyl(lens,metal,0,-.377,0,.321,.122)
 cyl(lens,lit,0,-.017,0,.241,.637)
 for(let j=-2;j<=2;j++)tor(lens,honey,0,j*.128,0,.253,.024,true)
 cyl(lens,metal,0,.328,0,.314,.078)
 cyl(lens,navy,0,0,-.257,.316,.09,2)
 cyl(lens,gold,0,-.027,.222,.303,.119,2)
 cyl(lens,lit,0,-.027,.294,.245,.039,2)
 tor(lens,white,0,-.027,.314,.184,.018)
 cyl(kit,navy,0,5.744,0,.875,.101,0,.875,48)
 tor(kit,metal,0,5.79,0,.856,.042,true)
 add(g,geo('cap',()=>new T.SphereGeometry(1,48,14,0,Q,0,H)),yellow,0,5.78,0,.831,.561,.831)
 for(let i=0;i<8;i++){
  const f=group(kit);f.rotation.y=i*Q/8
  const rib=Array.from({length:10},(_,k)=>[0,5.784+.562*Math.sin(k*H/9),.829*Math.cos(k*H/9)])
  tube(f,gold,rib,.015,12)
 }
 cyl(kit,navy,0,6.359,0,.154,.142,0,.131,24)
 ball(kit,metal,0,6.521,0,.264)
}
const lightIsland=island(-2.9,-4.96,3.23,1.24,false)
buildLight(lightIsland)
function house(g,x,z,s,m){
 let a=group(g,x,0,z);a.scale.setScalar(s)
 box(a,milk,0,.61,0,1.9,1.26,1.29,.072)
 for(let k of [-1,1])box(a,m,k*.487,1.44,0,1.166,.154,1.55,.045,0,0,-k*.481)
 cyl(a,m,0,1.59,0,.13,.38)
 box(a,blue,0,.43,.672,.536,.831,.075,.028)
 const trim=painted(a)
 box(trim,redD,0,1.755,0,.147,.115,1.544,.05)
 ball(trim,metal,.152,.422,.732,.091)
 for(const k of [-1,1]){
  const w=group(trim,k*.601,.66,.652)
  box(w,navy,0,0,0,.418,.52,.071,.031)
  box(w,sky,0,0,.039,.325,.434,.02,.008)
  box(w,milk,0,0,.062,.04,.45,.032,.008)
  box(w,milk,0,.057,.062,.345,.037,.032,.008)
  box(w,wood,0,-.266,.056,.501,.067,.121,.02)
 }
}
house(island(4.5,-3.194,1.99,.959),0,.12,.849,red)
for(let [x,z,r] of [[-6.4,5.7,2.05],[.524,9.412,1.504],[12.25,5.638,1.729],[20.61,9.647,1.587],[29.28,6.08,1.328],[37.636,6.695,1.68],[47.24,8.472,2.448],[53.85,-12.1,2.98],[28,-13,3.3],[8.6,-13,3.67],[19.53,-12.48,3.017],[39.83,-13.16,3.152],[50.91,-11.6,2.333]]){
 let g=island(dockX(x),z,r,.62+r*.234)
 if(r>2&&x!==55.18)house(g,0,.28,.846,x%2>1?red:blue)
 else tree(g,-.13,0,0,.877,true)
}
// The whole span lifts from the far bank. Keep the near landing low so
// even a camera looking along the bridge sees the tug pass in front.
const crossings=[]
function bridge(x){
 const g=group(root,x,0,river(x)),reach=2.33,deck=1.585
 g.rotation.y=H
 const leaf=pivot(g,reach,deck,0)
 const trim=painted(leaf),hinges=painted(g),signal=simple(0xe95831)
 crossings.push({x,leaf,signal})
 for(const dir of [-1,1]){
  box(g,gold,dir*2.51,.758,0,.5,1.516,1.228,.074)
  for(let j=0;j<8;j++){
   const y=1.65-j*.205,u=dir*(2.514+j*.344)
   box(g,yellow,u,y*.5,0,.35,y,1.135,.034)
   box(g,maple,u,y,0,.351,.103,1.187,.024)
  }
  for(const z of [-.55,.55]){
   strut(g,gold,[dir*2.52,2.194,z],[dir*4.94,.752,z],.048)
   for(let j=0;j<=3;j++){
    const u=dir*(2.54+.69*j),y=1.936-.41*j
    cyl(g,gold,u,y,z,.059,.528)
   }
   ball(g,honey,dir*2.54,2.205,z,.199)
  }
 }
 for(let j=0;j<16;j++)box(leaf,j%4?maple:wood,-(j+.5)*reach/8,.069,0,reach/8-.012,.119,1.085,.019)
 for(const side of [-1,1]){
  const z=.531*side
  box(leaf,yellow,-reach,-.064,z,reach*2,.294,.152,.051)
  box(leaf,redD,-reach,-.173,z,reach*2-.1,.076,.166,.03)
  for(let i=0;i<7;i++)cyl(leaf,gold,-.16-.723*i,.382,z,.046,.644)
  box(leaf,yellow,-reach,.697,z,4.57,.12,.129,.059)
  cyl(g,navy,reach,deck,.621*side,.321,.174,2)
  cyl(g,metal,reach,deck,.725*side,.224,.067,2)
  cyl(g,red,reach,deck,.771*side,.125,.066,2)
  cyl(g,navy,2.46,2.179,.703*side,.072,1.062)
  cyl(g,yellow,2.46,2.684,.703*side,.169,.154)
  // A hooded navigation light changes with the actual bridge clearance.
  const lens=group(hinges,2.46,2.813,.703*side)
  cyl(lens,navy,0,0,0,.175,.251,0,.175,16)
  cyl(lens,honey,0,.152,0,.193,.081,0,.131,16)
  cyl(lens,navy,0,.213,0,.04,.062,0,.04,12)
  cyl(g,signal,2.46,2.817,side*.703,.181,.155,0,.181,16)
  for(let j=0;j<6;j++){
   const a=Q*j/6
   cyl(hinges,milk,reach+.269*Math.cos(a),deck+.269*Math.sin(a),.721*side,.023,.043,2,.023,8)
  }
  for(let j=0;j<4;j++)cyl(trim,metal,-.639-j*1.14,-.109,side*.615,.05,.043,2,.05,10)
 }
 // In the raised position the underside faces the lens.
 for(let i=0;i<4;i++){
  const a=-.05-i*1.14,b=a-1.14
  box(leaf,gold,a,-.068,0,.108,.199,1,.026)
  for(let s of [-1,1])strut(leaf,yellow,[a,-.097,s*.494],[b,-.097,-s*.494],.065)
 }
 box(leaf,red,-4.608,-.033,0,.108,.254,1.083,.036)
 for(let i=0;i<4;i++){
  const x=-.62-i*1.14
  cyl(trim,navy,x,-.165,0,.122,.081,0,.122,12)
  cyl(trim,honey,x,-.217,0,.08,.046,0,.08,6)
  box(trim,white,-4.609,-.163,(i-1.5)*.26,.085,.03,.131,.009,0,-.349)
 }
 for(let s of [-1,1])cyl(leaf,milk,-4.347,.702,.531*s,.082,.193,1)
}
bridge(3.53);bridge(dockX(22.905))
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
const cloth=mat(0xeed7ae),cabin=painted(boat)
function cabinPane(x,y,z,angle,w){
 const a=group(cabin,x,y,z);a.rotation.y=angle
 box(a,navy,0,0,0,w,.278,.048,.024)
 box(a,metal,0,0,.021,w-.026,.251,.018,.009)
 box(a,deep,0,0,.031,w-.052,.226,.017,.008)
 box(a,sky,0,.048,.041,w-.064,.103,.005,.002)
 box(a,milk,-.054,.028,.046,.022,.111,.006,.002,0,0,-.303)
}
for(let s of [-1,1]){
 for(let j=0;j<2;j++){
  cabinPane(-.034+.357*j,1.223,s*.465,s===1?0:P,.292)
  if(s===1)cabinPane(.556,1.223,(j-.5)*.351,H,.309)
 }
 for(let j=0;j<3;j++){
  let x=j*.397-.49
  cyl(boat,metal,x,.793,s*.57,.119,.058,2);cyl(boat,navy,x,.793,s*.61,.078,.025,2)
 }
 for(let j=0;j<4;j++){
  let x=-.944+.56*j
  tor(boat,rubber,x,.218,s*(.796-.089*x*x),.146,.069)

 }
}
cyl(boat,redD,-.685,1.228,0,.176,.765)
cyl(boat,rubber,-.685,1.573,0,.214,.181)
cyl(boat,white,-.685,1.326,0,.178,.141)
// Stack collar, vent, brass whistle and masthead lamp.
tor(cabin,redD,-.685,1.064,0,.18,.031,true)
tor(cabin,metal,-.685,1.469,0,.18,.019,true)
tor(cabin,rubber,-.685,1.668,0,.182,.038,true)
cyl(cabin,black,-.685,1.667,0,.151,.017)
cyl(cabin,metal,.091,1.704,0,.025,.334)
cyl(cabin,navy,.091,1.596,0,.082,.132,0,.053)
cyl(cabin,honey,.091,1.868,0,.076,.132)
cyl(cabin,navy,.091,1.944,0,.083,.046,0,.061)
cyl(cabin,metal,-.178,1.606,.287,.024,.15)
cyl(cabin,gold,-.127,1.679,.287,.04,.197,1,.068)
for(const k of [-1,1]){
 // Each tire hangs from a line looped through its rim.
 for(let j=0;j<4;j++){
  const u=-.944+.56*j,v=k*(.796-.089*u*u)
  tube(cabin,cloth,[[u,.55,k*.613],[u,.479,k*.772],[u,.392,v+k*.078],[u,.314,v],[u,.39,v-k*.06]],.017,10)
 }
 box(cabin,navy,.288,1.552,k*.419,.173,.051,.105,.022)
 ball(cabin,k>0?mint:redD,.292,1.595,k*.421,.115,.093,.091)
 for(let j=0;j<3;j++){
  const x=j*.397-.49
  tor(cabin,metal,x,.793,k*.614,.097,.016)
 }
 // Aft lockers and a grab rail either side of the funnel.
 const locker=group(cabin,-.702,.793,k*.35);locker.rotation.y=-H
 box(locker,deep,0,0,.003,.252,.363,.056,.022)
 box(locker,blue,0,0,.029,.211,.329,.038,.016)
 for(let j=0;j<3;j++)box(locker,navy,0,.036+j*.037,.052,.123,.014,.01,.004)
 ball(locker,honey,0,-.077,.062,.048)
 tube(locker,metal,[[-.103,.212,0],[-.103,.266,.041],[.103,.266,.041],[.103,.212,0]],.012,10)
}
for(let j=0;j<4;j++)box(cabin,metal,-.851,.564+j*.055,0,.049,.018,.284,.008)
for(let j=0;j<3;j++)tor(cabin,cloth,-.931,.538+j*.029,.273,.122,.018,true)
cyl(cabin,navy,-.922,.594,-.292,.081,.133)
cyl(cabin,metal,-.922,.652,-.292,.116,.044)
box(cabin,redD,.143,1.537,-.037,.378,.05,.157,.023)

const foam=[],puffs=[]
for(let i=0;i<44;i++)foam.push(object(boat,bead,white,0,0,0,1,1,1,0,0,0,false))
for(let i=0;i<4;i++)puffs.push(object(boat,sphere,white,0,0,0,1,1,1,0,0,0,false))
// On the tight bends stagger the two banks. A constant spacing put
// several buoys inside the sweep of the tug's rubber fenders.
const buoyBends={2:-3.85,5:1.58,12:14.39,27:45.14,28:49.19,30:52.91,35:60.95,36:64.77,43:79.47,45:82.05,58:110.07}
const buoys=[]
for(let j=0;j<61;j++){
 const baseX=buoyBends[j]??(-9+j*2.04),x=baseX+(baseX>69?testLength:0)
 if(j===3||j===55||Math.abs(x+.86)<.9||Math.abs(x-dockX(91.14))<.9||Math.abs(x-3.53)<1||Math.abs(x-dockX(22.9))<1||Math.abs(x-dockX(53.51))<1||Math.abs(x-dockX(85.4))<1)continue
 let b=pivot(root,x,waterY,river(x)+1.305*(j%2?1:-1));buoys.push(b)
 ball(b,yellow,0,.045,0,.42,.444,.42);tor(b,milk,0,.076,0,.217,.028,true)
 cyl(b,gold,0,.291,0,.027,.137);tor(b,metal,0,.398,0,.072,.023)
}

// Projector media stay in their original aspect ratios at every camera angle.
const images=await posters,pressureTex=images.at(-2),golfTex=images.at(-1)
const clips=media.map(({movie},id)=>{
 const v=document.createElement('video')
 v.muted=true;v.loop=true;v.playsInline=true;v.preload='auto';v.disablePictureInPicture=true
 v.setAttribute('playsinline','')
 const tex=new T.VideoTexture(v);tex.colorSpace=T.NoColorSpace;tex.minFilter=T.LinearFilter
 return {v,tex,img:images[id],movie,id,on:false,ready:false,starting:false,blend:0,
  uniforms:{poster:{value:images[id]},frame:{value:images[id]},live:{value:0}}}
})
// Posters are sRGB textures (hardware decoded). Browser video samples are
// already encoded. Convert those once here, before mixing in linear light.
function videoSurface(uniforms){
 return new T.ShaderMaterial({uniforms,
  vertexShader:`varying vec2 coord;
   void main(){coord=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 coord;
   uniform sampler2D poster,frame;
   uniform float live;
   void main(){
    vec3 col=texture2D(poster,coord).rgb;
    if(live>0.){
     vec3 v=texture2D(frame,coord).rgb;
     vec3 linear=mix(v/12.92,pow((v+.055)/1.055,vec3(2.4)),step(vec3(.04045),v));
     col=mix(col,linear,live);
    }
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`})
}
function mural(g,x,y,z,w,h,r,map,crop=[0,0,1,1],video=null){
 const a=new T.Shape(),X=w*.5,Y=h*.5
 a.moveTo(-X+r,-Y);a.lineTo(X-r,-Y);a.quadraticCurveTo(X,-Y,X,-Y+r);a.lineTo(X,Y-r);a.quadraticCurveTo(X,Y,X-r,Y);a.lineTo(-X+r,Y);a.quadraticCurveTo(-X,Y,-X,Y-r);a.lineTo(-X,-Y+r);a.quadraticCurveTo(-X,-Y,-X+r,-Y)
 const shape=new T.ShapeGeometry(a,12),p=shape.attributes.position,uv=shape.attributes.uv
 for(let i=0;i<uv.count;i++)uv.setXY(i,crop[0]+(p.getX(i)/w+.5)*crop[2],1-crop[1]-(.5-p.getY(i)/h)*crop[3])
 const m=video?videoSurface(video.uniforms):new T.MeshBasicMaterial({map})
 return object(g,shape,m,x,y,z,1,1,1,0,0,0,false)
}
function sign(g,x,y,z,w,h,t,col='#fff3d5',weight=800){
 const a=texture(Math.ceil(202*w),Math.ceil(202*h),(q,W,U)=>{
  q.fillStyle=col;q.font=weight+' '+U*.84+'px Strong, Arial';q.letterSpacing='1px';q.textAlign='center';q.textBaseline='middle';q.fillText(t,W/2,U*.53,W)
 })
 const m=new T.MeshBasicMaterial({map:a,transparent:true,depthWrite:false})
 return object(g,quad,m,x,y,z,w,h,1,0,0,0,false)
}
function pier(x,z,w,d,c=maple,worldX=dockX(x)){
 let g=group(root,worldX,0,z);pool(g,0,.001,0,w*1.45,d*1.53)
 box(g,planks,0,1.137,0,w,.365,d,.119)
 const caps=painted(g)
 let n=Math.round(w/.444)
 for(let i=0;i<n;i++){
  cyl(caps,bark,w*((i+.5)/n-.5),1.477,d/2-.141,.022,.009,0,.022,8)
 }
 for(let i=0;i<n;i++)box(g,i%5===0?wood:c,w*((i+.5)/n-.5),1.38,0,w/n-.012,.191,d+.046,.028)
 for(let j=0;j<=Math.ceil(w/2.16);j++){
  let u=(w-.582)*(j/Math.ceil(w/2.16)-.5)
  for(let s of [-1,1]){
   let v=s*(d*.5-.041)
   cyl(g,bark,u,.777,v,.176,1.554)
   cyl(g,wood,u,1.564,v,.177,.073)
   if(s===1){
    cyl(caps,navy,u,1.514,v,.183,.048,0,.183,20)
    cyl(caps,maple,u,1.602,v,.118,.014,0,.118,20)
    cyl(caps,bark,u,1.617,v,.034,.025,0,.034,8)
   }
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
 if(s>.52){
  const tag=group(a,0,s*.567,s*.503);tag.rotation.z=.097
  box(tag,cloth,0,0,0,.216,.128,.015,.007)
  for(let j=0;j<2;j++)box(tag,deep,-.014*j,.018-j*.041,.009,.132-.029*j,.013,.008,0)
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
 const pulley=painted(boom)
 cyl(pulley,metal,0,2.811,.356,.177,.114,2)
 cyl(pulley,navy,0,2.811,.428,.083,.052,2,.083,6)
 for(let k=0;k<6;k++)cyl(pulley,milk,.293*Math.sin(k*Q/6),2.811+.293*Math.cos(k*Q/6),.275,.027,.034,2,.027,8)
 for(let i=0;i<4;i++)box(pulley,navy,-.702+i*.168,2.53,.201,.058,.152,.017,.007,0,0,-.359)
 cyl(boom,navy,1.951,2.014,0,.02,.985);cyl(boom,navy,1.951,1.531,0,.09,.131,2)
 for(let j of [-1,1])strut(boom,navy,[1.951,1.531,0],[1.951+j*.291,1.252,0],.017)
 crate(boom,1.951,.661,0,.582,yellow)
}
const sticks=[]
function cabinet(parent,x,z,m,k,label,ang=0){
 const isAd=k===3||k===4,a=group(parent,x,0,z);a.rotation.y=ang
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
 const clip=clips[isAd?3:k>4?k-1:k],crop=k===3?[114/1280,99/720,302/1280,536/720]:k===4?[864/1280,99/720,301/1280,536/720]:undefined
 mural(b,0,0,.325,3.154,5.607,.134,clip.img,crop,clip)
 box(a,m,0,.72,.765,3.86,.214,.497,.096)
 // Keep the cabinet details confined to the enclosure and control shelf.
 const hardware=painted(a),edge=group(hardware,0,3.64,0);edge.rotation.x=b.rotation.x
 for(let side of [-1,1]){
  box(edge,metal,side*1.72,0,.285,.02,5.644,.025,.009)
  for(let y of [-2.725,2.725]){
   cyl(edge,navy,side*1.725,y,.293,.038,.026,2,.038,12)
   cyl(edge,milk,side*1.725,y,.309,.019,.008,2,.019,8)
  }
  for(let j=0;j<5;j++)box(edge,navy,side*1.891,1.995+j*.096,-.147,.021,.043,.377,.009)
  box(hardware,navy,side*1.63,.411,.948,.083,.017,.012,.003,0,0,side*.58)
  box(hardware,navy,side*1.481,.125,.843,.343,.075,.091,.025)
 }
 if(!isAd){
  box(hardware,deep,-.293,.727,1.019,.357,.14,.036,.018)
  box(hardware,metal,-.293,.727,1.041,.208,.074,.018,.009)
  box(hardware,rubber,-.293,.727,1.055,.144,.034,.017,.007)
  for(let i=0;i<4;i++)box(hardware,deep,.114+i*.067,.729,1.016,.036,.103,.014,.006)
 }
 if(!isAd){
   cyl(a,navy,-1.362,.863,.779,.221,.073)
   const stick=painted(a,-1.362,.888,.779)
   sticks.push({stick,clip})
   cyl(stick,metal,0,.131,0,.053,.347,0,.053,18)
   cyl(stick,rubber,0,.046,0,.134,.135,0,.063,18)
   ball(stick,red,0,.331,0,.345)
   tor(hardware,honey,-1.362,.895,.779,.192,.014,true)
   for(let j=0;j<3;j++){
    cyl(a,navy,.654+j*.389,.846,.811,.166,.048)
    cyl(a,[honey,white,tomato][j],.654+j*.389,.901,.811,.14,.095)
   }
 }else{
  for(let i=0;i<=8;i++)box(a,i===0?yellow:milk,-1.51+i*.375,.799,.946,.177,.115,.132,.024)
 }
 return a
}
const games=group(pier(13.116+extension/2,-4.917,19.38+extension,5.84),-extension/2)
crane(games,-8.672,.591,1.222)
const gameX=[8.271,13.574,18.858,23.995,29.315,18.858+extension]
const cabinetDepth=[.132,-.418,.132,.019,-.418,.132],yaw=[.168,0,-.096,.093,0,-.161]
for(let j=0;j<gameX.length;j++){
 cabinet(games,gameX[j]-13.116,cabinetDepth[j],[blue,red,mint,tomato,blue,red][j],j<3?j:j+2,
  ['AQUA JAM','COLOR BLOCK RUSH','GIFT STACK','PACK IT SHUT!','FLOAT OUT','PAINT BY LOGIC'][j],yaw[j])
}
for(let [x,j] of [[-8.1,1],[-2.25,0],[3.159,2],[8.44,1],[13.535,2],[18.91,0],[24.124,1]]){
 tree(games,x,0,-1.35,1.313,true)
 if(j===0||x===3.159||x===13.535)continue
 crate(games,x,0,1.637,.748,[yellow,blue,red][j],.11)
 crate(games,x,.756,1.637,.562,[mint,red,white][j],-.2)
 crate(games,x+.515,0,2.06,.454,honey,-.22)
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
// The chart is a physical plotting instrument. Both readings come from
// the A/B comparison in the original walkthrough (live v18 is the baseline).
const bars=[],total=64
const plot=pivot(base)
for(let i=0;i<total;i++){
 const u=i/(total-1),x=(u-.5)*12.88,len=.21+row[Math.round(u*(row.length-1))]*2.29
 bars.push({len,x})
 box(base,i%8===0?yellow:sky,x,1.43,1.589,.041,i%8===0?.241:.111,.062,.008)
}
const posts=new T.InstancedMesh(bevelShape(.176,1,.781,.066),white,total)
posts.castShadow=true;posts.receiveShadow=true;posts.frustumCulled=false;plot.add(posts)
const barColor=new T.Color(),lastBar=new T.Color(0xffe45b)
for(let i=0;i<total;i++)posts.setColorAt(i,barColor.set(0xffb016).lerp(lastBar,i/total))
const matrix=new T.Matrix4()
for(let j=0;j<5;j++)sign(base,-6.24+j*3.12,.932,1.663,1,.469,''+(j?j*100:1))
const instrument=group(base,0,0,-.954)
box(instrument,navy,0,3.56,-.407,12.35,4.45,1.335,.49)
box(instrument,blue,0,3.63,-.067,12.17,4.37,.849,.409)
box(instrument,deep,0,4.543,.29,11.91,2.182,.296,.137)
for(const s of [-1,1]){
 const p=group(instrument,s*5.575,0,.048)
 cyl(p,metal,0,4.494,0,.201,4.703)
 cyl(p,navy,0,5.67,0,.313,.831)
 cyl(p,gold,0,6.837,0,.31,.176)
 ball(p,red,0,7.129,0,.462,.577,.462)
 for(let j=0;j<5;j++)box(p,sky,0,4.114+j*.221,.438,.306,.086,.089,.032)
 strut(p,gold,[0,6.441,0],[-s*1.921,6.441,0],.123)
}
box(instrument,navy,0,4.123,.495,7.76,1.244,.541,.254)
box(instrument,royal,0,4.123,.742,7.511,1.086,.194,.093)
sign(instrument,0,4.159,.85,6.854,.82,'A/B LEVEL SETS','#ffdd58',900)
const wiring=painted(instrument)
for(const side of [-1,1]){
 for(let i=0;i<2;i++){
  const x=side*(4.487+i*.248),y=4.162+i*.204,u=5.203-i*.207
  tube(wiring,i?metal:navy,[[side*5.467,u,.468],[x+side*.183,u,.499],[x,u-.14,.518],[x,y+.143,.529],[x-.183*side,y,.531],[side*3.792,y,.54]],.057,21)
  cyl(wiring,metal,side*3.945,y,.54,.091,.127,1,.091,12)
 }
 for(let j=0;j<2;j++)cyl(wiring,metal,side*5.575,5.32+j*.77,.048,.346,.091)
}
const dials=[]
for(let side of [-1,1]){
 const g=group(instrument,side*2.368,7.064,.12)
 const control=side<0,value=control?6:52,paint=control?mint:red
 const ink=control?'#007d72':'#bd3219'
 cyl(g,deep,0,0,-.081,2.193,.98,2,2.193,80)
 tor(g,metal,0,0,.377,2.05,.174)
 tor(g,yellow,0,0,.503,2.023,.071)
 cyl(g,navy,0,0,.435,1.957,.156,2,1.957,80)
 tor(g,blue,0,0,.502,1.903,.052)
 const face=texture(768,768,(q,w,h)=>{
  q.translate(w/2,h/2)
  const grad=q.createRadialGradient(-95,-80,90,0,0,382)
  grad.addColorStop(0,'#fffdf2');grad.addColorStop(.9,'#ffedc4');grad.addColorStop(1,'#d3924f')
  q.fillStyle=grad;q.fillRect(-384,-384,768,768)
  q.lineWidth=42;q.lineCap='round'
  for(const [f,col] of [[1,'#cfdbde'],[value/100,ink]]){
   q.strokeStyle=col;q.beginPath();q.arc(0,0,313,P*1.005,P*(1.005+f*.99));q.stroke()
  }
  q.fillStyle='#1a3159'
  for(let i=0;i<=40;i++){
   q.save();q.rotate(P*(i/40-.5))
   q.fillRect(-3,-278,6,i%5===0?38:16);q.restore()
  }
  q.textAlign='center'
  q.font='820 31px Strong, Arial'
  for(let i=0;i<=4;i++){
   const a=P*(1+i/4)
   if(i!==2)q.fillText(String(i*25),206*Math.cos(a),202*Math.sin(a)+10)
  }
  q.fillStyle=ink
  q.font='900 163px Strong, Arial';q.fillText(value+'%',0,187,465)
  q.fillStyle='#203458';q.font='870 51px Strong, Arial';q.fillText('VS LIVE',0,247,368)
 })
 const faceMat=new T.MeshBasicMaterial({map:face})
 object(g,new T.CircleGeometry(1.86,88),faceMat,0,0,.521,1,1,1,0,0,0,false)
 const ring=painted(g)
 for(let j=0;j<36;j++){
  const a=(j+.5)*Q/36
  box(ring,gold,2.152*Math.cos(a),2.152*Math.sin(a),.491,.069,.027,.037,.012,0,0,a)
 }
 tor(ring,metal,0,0,.845,.206,.023)
 cyl(ring,navy,0,0,.914,.065,.03,2,.065,16)
 const hand=pivot(g,0,0,.682)
 const pointer=new T.Shape()
 pointer.moveTo(-.131,0);pointer.lineTo(0,1.493);pointer.lineTo(.131,0);pointer.closePath()
 extr(hand,paint,pointer,0,0,0,.064,.026)
 cyl(g,navy,0,0,.708,.266,.213,2);cyl(g,yellow,0,0,.85,.17,.102,2)
 for(let j=0;j<4;j++){
  let a=Q*(j+.5)/4
  cyl(g,deep,2.064*Math.cos(a),2.064*Math.sin(a),.551,.077,.073,2)
  box(ring,metal,2.064*Math.cos(a),2.064*Math.sin(a),.592,.084,.022,.012,.005,0,0,a)
 }
 box(g,navy,0,-1.946,.575,3.536,.821,.478,.207)
 box(g,paint,0,-1.936,.796,3.401,.688,.177,.087)
 sign(g,0,-1.931,.896,3.119,.468,control?'V18 CONTROL':'V19 REORDER')
 dials.push({hand,value})
}
await yieldFrame()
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
const cameraTrim=painted(projector)
for(let k of [-1,1]){
 box(cameraTrim,gold,0,3.7+k*.683,.826,2.091,.039,.027,.012)
 for(let i=0;i<6;i++)box(cameraTrim,redD,k*1.17,3.369+i*.139,.822,.122,.062,.047,.016)
 cyl(cameraTrim,navy,k*.535,2.855,.052,.141,.371,2)
 cyl(cameraTrim,metal,k*.535,2.855,.246,.072,.032,2)
}
box(cameraTrim,navy,-1.389,3.686,0,.198,.709,.685,.079)
box(cameraTrim,metal,-1.516,3.686,0,.099,.491,.463,.044)
const lamp=group(projector,1.343,3.704,0);lamp.rotation.y=-.745
cyl(lamp,gold,.271,0,0,.472,.672,1)
cyl(lamp,yellow,.752,0,0,.822,.534,1,.526)
tor(lamp,blue,1.022,0,0,.708,.129,false,H)
tor(lamp,navy,.579,0,0,.603,.051,false,H)
tor(lamp,metal,1.121,0,0,.651,.028,false,H)
tor(lamp,sky,1.159,0,0,.386,.017,false,H)
cyl(lamp,deep,1.048,0,0,.586,.117,1);ball(lamp,sky,1.143,0,0,.257,1.062,1.062)
for(let i=0;i<7;i++)box(projector,yellow,-.768+.239*i,2.97,.799,.131,.08,.081,.025)
for(let i=0;i<3;i++)crate(cinema,6.029+.116*i,i*.71,.917,.706,[yellow,blue,red][i],.21*i)
tree(cinema,6.51,0,-.609,1.659,true)
const tape=group(root,extension)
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
const clouds=[]
function addCloud(x,y,z,s){
 x=dockX(x)
 const mesh=object(root,cloudMesh,porcelain,x,y,z,s,s,s,0,.26*Math.sin(x),0,false)
 clouds.push({mesh,x,y,z,s,phase:x*.731})
}
for(let x of [6,12,16,23,39,47,53,60])addCloud(x,7.92+rand()*2.08,-16-rand()*6,.84+rand()*.4)
// Painted harbor. The two ends share the same island geometry and layout.
await yieldFrame()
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
await yieldFrame()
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
}
const sameSeed=seed
garden(lightIsland)
const farLight=island(dockX(89.1),-4.96,3.23,1.24,false)
buildLight(farLight);seed=sameSeed;garden(farLight)
for(const offset of [0,92]){
 addCloud(offset-10.14,6.54,-11.79,.968)
 addCloud(offset+4.87,8.32,-19.13,1.25)
}
for(let i=0;i<57+testSpans;i++){
 const x=(i-2)*2.26,g=group(root,x,0,river(x))
 for(let s of [-1,1]){
  const X=s*.941,off=river(x+X)-river(x)
  const foot=bevelShape(.399,.22,3.55,.019).clone(),p=foot.attributes.position
  for(let j=0;j<p.count;j++)p.setZ(j,p.getZ(j)+river(x+X+p.getX(j))-river(x+X))
  foot.computeVertexNormals()
  add(g,foot,redD,X,.116,off)
 }
}
for(let x of [10.93,16.23,21.689,23.4,38.17,51.734,56.375,67.28,80.25,94.47]){
 const g=island(dockX(x),-9.417,1.782,.908,false)
 tree(g,.84,0,-.35,.927,true);tree(g,-.65,0,-.475,1.318,false)
 bush(g,.24,0,.68,.551,sage,true)
}
for(let [x,z,r] of [[57.4,7.265,1.78],[63.83,7.26,1.696],[70.366,9.41,1.821],[72.77,-14.27,2.331],[97.47,-3.194,1.934],[99.13,-10.916,2.467]]){
 const a=island(dockX(x),z,r,.62+r*.234)
 if(r>2)house(a,0,.28,.846,x>96?red:blue)
 else bush(a,0,0,0,.751,sage,true)
}
for(let j=0;j<gameX.length;j++){
 let g=group(games,gameX[j]-13.116,0,cabinetDepth[j]);g.rotation.y=yaw[j]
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
bridge(dockX(53.51));bridge(dockX(85.4))


// A phone tethered to a frame-time scope. These are the illustrative
// Marble Garden runs shown in the project gallery, never device telemetry.
const bench=pier(null,-4.745,10.78,5.91,wood,testX)
const scope=group(bench,1.285,.089,-.597)
const casing=painted(scope)
for(const x of [-2.624,2.624]){
 box(casing,rubber,x,.125,0,1.062,.428,2.75,.094)
 box(casing,honey,x,.307,0,1.041,.158,2.629,.048)
}
box(casing,mint,0,3.236,0,7.026,5.96,2.93,.536)
box(casing,deep,0,3.189,1.24,6.638,5.428,.841,.414)
box(casing,white,0,3.635,1.441,6.409,4.357,.629,.352)
box(casing,black,0,3.658,1.663,6.106,4.069,.398,.198)
for(let k of [-1,1]){
 for(let j=0;j<9;j++)box(casing,navy,3.501*k,3.193,.864-.215*j,.057,2.71,.088,.024)
 for(let q of [1.685,5.575])cyl(casing,gold,k*3.04,q,1.711,.068,.098,2)
 box(casing,deep,k*1.637,6.291,0,.22,.649,.34,.055)
}
box(casing,redD,0,6.764,0,4.673,1.082,1.456,.262)
box(casing,red,0,6.804,.533,4.501,.942,.491,.212)
sign(scope,0,6.834,.79,3.624,.869,'Sweet60')
const traces=texture(1040,683,(c,w,h)=>{
 c.fillStyle='#101937';c.fillRect(0,0,w,h)
 c.font='800 49px Strong';c.textAlign='center';c.fillStyle='#fad26a';c.fillText('SAMPLE RUN',520,69)
 for(const x of [58,767])c.fillRect(x,49,208,5)
 for(let i=0;i<2;i++){
  c.save();c.translate(0,111+268*i)
  const tint=i?'#71f7bb':'#ff849d'
  c.fillStyle='#203053';c.beginPath();c.roundRect(31,0,978,243,32);c.fill()
  c.fillStyle='#fff3d9';c.font='800 53px Strong';c.fillText(i?'REPLAY':'BEFORE',218,80)
  c.fillStyle=tint;c.font='900 88px Strong';c.fillText(i?'59 FPS':'48 FPS',217,182)
  c.fillStyle='#33446c'
  for(let y=41;y<210;y+=40)c.fillRect(414,y,558,2)
  for(let x=414;x<974;x+=46)c.fillRect(x,39,2,163)
  c.strokeStyle=tint;c.lineWidth=11;c.lineJoin='round';c.beginPath()
  for(let n=0;n<=120;n++){
   let spike=0
   for(const j of [23,54,104])spike+=Math.max(0,1-Math.abs(n-j)/3)
   const y=i?122+3*Math.cos(n*.71)+6*Math.sin(n*.23):143+9*Math.cos(n*.61)+13*Math.sin(.228*n)-93*spike
   c.lineTo(414+n*4.643,y)
  }
  c.stroke();c.restore()
 }
})
mural(scope,0,3.649,1.875,5.896,3.869,.174,traces)
const scanLight=simple(0xffeeb2),scan=pivot(scope,0,3.35,1.899)
for(let k of [-1,1])box(scan,scanLight,0,k*.76,0,.027,1.019,.013,0)
for(const x of [-2.504,2.504]){
 cyl(casing,metal,x,.957,1.61,.418,.369,2)
 cyl(casing,milk,x,.957,1.835,.312,.146,2)
 box(casing,red,x+.055,1.09,1.915,.058,.23,.032,.013,0,0,-.382)
}
for(let n=-3;n<=3;n++){
 box(casing,navy,n*.491,.961,1.673,.391,.392,.139,.08)
 box(casing,[mint,sky,yellow,red,red,yellow,sky][n+3],n*.491,.962,1.801,.324,.319,.231,.065)
}
const handset=group(bench,-3.354,0,.377)
handset.rotation.y=.191
const frame=painted(handset)
box(frame,navy,0,.179,.09,2.815,.354,2.075,.125)
box(frame,yellow,0,.467,.052,2.621,.319,1.755,.132)
box(frame,deep,0,3.147,0,2.781,5.382,.847,.414)
box(frame,metal,0,3.152,.264,2.704,5.271,.477,.236)
box(frame,black,0,3.153,.401,2.618,5.194,.304,.146)
box(frame,royal,0,3.159,.534,2.394,4.801,.112,.055)
box(frame,navy,0,5.434,.603,.752,.156,.081,.038)
box(frame,white,0,.945,.608,.823,.048,.034,.014)
sign(handset,0,4.907,.622,2.109,.416,'DEMO')
const beads=[red,tomato,honey,mint,sky]
for(let i=0;i<3;i++){
 let x=(i-1)*.733
 box(frame,deep,x,2.895,.591,.677,3.308,.117,.054)
 for(let j=0;j<[5,2,4][i];j++)ball(frame,beads[(i+j*2)%5],x,1.645+.619*j,.661,.597,.597,.25)
}
const marble=pivot(handset,0,4.21,.68)
ball(marble,honey,0,0,0,.593,.593,.248)
tor(marble,white,0,0,.071,.305,.026)
tube(bench,rubber,[[-3.281,.44,1.16],[-3.035,.214,1.967],[-2.426,.129,2.278],[-1.984,.343,1.929],[-1.784,.527,1.111]],.077)
for(const x of [-3.275,-1.784])cyl(bench,metal,x,.5,1.283,.123,.429,2)
function runTest(s,t){
 if(t<41||t>57)return
 const u=(s*.42)%1
 scan.position.x=-.594+3.131*u
 marble.position.y=4.204-1.309*step(.039,.419,u)+1.309*step(.696,.998,u)
}
await yieldFrame()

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
// Each station has a different handheld tool. The grip points line up
// with the two mittens and the whole tool sits below the visor.
function stationKit(a,head,i,m){
 const shell=painted(head),tools=painted(a)
 for(let k of [-1,1]){
  cyl(shell,milk,k*.996,.019,-.002,.103,.024,1,.103,20)
  cyl(shell,m,k*1.014,.019,-.002,.061,.026,1,.061,16)
  box(tools,navy,k*.392,.261,.139,.608,.088,.676,.042)
  box(tools,white,k*.392,.426,.462,.313,.053,.044,.019)
  ball(tools,milk,k*.68,.838,.562,.151,.117,.138)
 }
 tube(shell,lit,[[-.092,-.103,.693],[0,-.142,.695],[.092,-.103,.693]],.017,10)
 if(i===0){
  box(shell,royal,0,.379,.749,1.412,.059,.16,.029)
  for(let j=0;j<3;j++)box(shell,honey,(j-1)*.086,.435,.867,.041,.074,.019,.009,0,0,-.31)
  const pad=group(tools,0,.779,.629);pad.rotation.x=-.19
  box(pad,navy,0,0,0,1.237,.363,.192,.093)
  for(let k of [-1,1]){
   add(pad,sphere,deep,k*.487,-.023,.007,.427,.453,.251,0,0,-k*.423)
   box(pad,milk,k*.434,.181,0,.233,.063,.124,.028)
  }
  for(let n=0;n<2;n++)box(pad,white,-.437,.019,.128,.244,.077,.055,.019,0,0,n*H)
  for(let n=0;n<4;n++)cyl(pad,[red,honey,sky,mint][n],.415+.092*Math.cos(n*H),.013+.092*Math.sin(n*H),.143,.045,.063,2,.045,12)
  for(let k of [-1,1])cyl(pad,rubber,k*.147,-.054,.141,.083,.076,2,.083,16)
  box(pad,sky,0,.093,.105,.117,.031,.017,.006)
 }else if(i===1){
  const board=group(tools,-.616,.772,.644)
  board.rotation.set(-.308,0,-.239)
  add(board,sphere,maple,0,0,0,.772,.519,.108)
  const colors=[mint,blue,honey,red,white]
  for(let j=0;j<5;j++){
   const f=.329+j*.649
   ball(board,colors[j],.296*Math.cos(f),.156*Math.sin(f),.051,.119,.102,.062)
  }
  tor(board,bark,-.133,-.062,.056,.056,.016)
  const brush=group(tools,.811,.733,.462)
  brush.rotation.z=-.335
  cyl(brush,bark,0,.263,0,.042,.911,0,.055,12)
  cyl(brush,metal,0,.708,0,.067,.18,0,.089,14)
  ball(brush,cloth,0,.889,0,.187,.251,.143)
  ball(brush,red,0,.967,0,.162,.171,.137)
  tor(shell,redD,-.186,.54,.018,.116,.033,true)
 }else{
  box(shell,mint,0,.036,.724,.194,.055,.041,.02)
  for(let k of [-1,1])box(shell,mint,.601*k,.064,.671,.17,.061,.062,.029)
  const pad=group(tools,0,.832,.649);pad.rotation.x=-.171
  box(pad,navy,0,0,0,1.284,.501,.116,.057)
  box(pad,milk,0,0,.056,1.18,.414,.04,.019)
  box(pad,mint,-.366,0,.089,.332,.315,.034,.016)
  ball(pad,honey,-.366,.034,.111,.139,.139,.033)
  for(let j=0;j<3;j++)box(pad,[deep,sky,mint][j],.166-.052*j,.115-.115*j,.082,.617-.102*j,.061,.03,.014)
 }
}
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
 stationKit(a,head,i,m)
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
const gantry=group(root,dockX(53.42),1.498,-4.662)
for(let i=0;i<12;i++)cyl(gantry,milk,(i-5.5)*.344,.877,0,.164,1.281,2)
for(let j of [-1,1])box(gantry,red,0,.719,j*.682,4.173,.354,.189,.084)
for(let j of [-1,1])box(gantry,deep,j*1.509,.372,0,.177,.759,1.616,.044)
const transfer=pivot(gantry)
crate(transfer,0,0,0,.798,yellow)


// Mini golf. The photo sits on the course beside a moving windmill.
const millIsland=island(dockX(71.865),-5.003,2.616,1.24,false)
const mill=group(millIsland,-.149,0,-.379)
mill.rotation.y=-.713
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
const millTrim=painted(mill)
for(let i=0;i<5;i++){
 const b=group(millTrim)
 b.rotation.y=(i+.5)*Q/5
 const frame=group(b,0,2.638,1.247);frame.rotation.x=-.174
 box(frame,deep,0,0,0,.447,.593,.094,.047)
 box(frame,sky,0,0,.044,.358,.506,.036,.017)
 box(frame,milk,0,0,.065,.041,.526,.024,.011)
 box(frame,milk,0,.031,.065,.373,.044,.026,.011)
 box(frame,wood,0,-.298,.052,.511,.091,.154,.036)
}
tor(millTrim,metal,0,3.91,0,1.388,.052,true)
const vanes=pivot(mill,0,3.969,1.588)
vanes.scale.set(.861,.861,1)
cyl(vanes,navy,0,0,-.336,.275,1.04,2)
cyl(vanes,red,0,0,.028,.509,.433,2)
cyl(vanes,yellow,0,0,.273,.28,.164,2)
const hub=painted(vanes)
cyl(hub,navy,0,0,.38,.136,.091,2,.136,6)
for(let i=0;i<8;i++)cyl(hub,milk,.379*Math.cos(i*Q/8),.379*Math.sin(i*Q/8),.221,.041,.028,2,.041,8)
for(let i=0;i<4;i++){
 const a=group(vanes);a.rotation.z=H*i
 box(a,gold,0,1.668,0,.158,2.684,.199,.041)
 for(let j of [-1,1])box(a,yellow,.33*j,2.044,0,.114,2.517,.208,.031)
 for(let j=0;j<6;j++)box(a,honey,0,.894+j*.473,0,.727,.096,.169,.027)
}
for(let j=0;j<5;j++)bush(millIsland,-2.133+.944*j,0,1.031+(j===0?-.774:.29),.442,sage,true)
const course=group(root,dockX(76.819),0,-4.813)
const oval=(m,y,w,h,d)=>{const q=group(course,0,y,0);q.scale.set(w,1,d);cyl(q,m,0,0,0,1,h,0,1,84)}
pool(course,0,.012,0,16.46,10.56)
oval(wood,.619,6.467,1.24,3.544)
oval(maple,1.171,6.62,.293,3.611)
oval(sage,1.319,6.489,.148,3.483)
const album=pivot(course)
// The planter ends before the caddy and the golfer's stance.
box(course,planks,-.372,1.524,-1.026,6.824,.352,1.46,.15)
box(course,field,-.372,1.702,-1.026,6.604,.045,1.21,.02)
const savedSeed=seed
const flowerBox=pivot(course,.239,1.713,-1.026)
for(let j=0;j<10;j++){
 const x=-3.461+j*.676
 bush(flowerBox,x,0,.163*Math.cos(4*j),.414+(j%3)*.043,j%3?field:sage,j%3!==1)
 if(j%3===1)tree(flowerBox,x,.011,-.227,.712+j*.027,true)
}
seed=savedSeed
const photo=group(album,.281,5.822,-1.396);photo.rotation.set(-.106,-.04,.072)
box(photo,maple,0,0,-.105,7.611,5.583,.393,.183)
box(photo,white,0,0,.079,7.578,5.529,.223,.109)
mural(photo,0,.237,.196,7.271,4.844,.089,golfTex)
sign(photo,0,-2.441,.201,6.451,.389,'Mini Golf     /     Roblox     /     5 courses','#142653',840)
for(let j of [-1,1])box(album,wood,j*2.164+.239,2.571,-1.487,.278,2.365,.393,.083)
const lane=[[-5.03,.489],[-3.72,1.727],[-1.04,2.144],[1.263,2.08],[3.349,1.899],[4.92,.97],[5.285,-.518]]
const putt=new T.CatmullRomCurve3(lane.map(([x,z])=>V(x,1.582,z)))
// Sweep one striped fairway and take a single rounded rail back around
// both ends. The original loose planks left exposed corners beside the cup.
const railA=[],railB=[],fairway=[],stripe=[],tri=[]
for(let i=0;i<=120;i++){
 const u=i/120,c=putt.getPointAt(u),f=putt.getTangentAt(u)
 for(let side of [-1,1]){
  const x=c.x-f.z*.865*side,z=c.z+f.x*.865*side
  ;(side<0?railA:railB).push([x,1.633,z])
  fairway.push(x,1.553,z)
  stripe.push(u,side*.5+.5)
 }
 const j=i*2
 if(i)tri.push(j-2,j-1,j,j-1,j+1,j)
}
const turfGeo=new T.BufferGeometry()
turfGeo.setAttribute('position',new T.Float32BufferAttribute(fairway,3))
turfGeo.setAttribute('uv',new T.Float32BufferAttribute(stripe,2));turfGeo.setIndex(tri);turfGeo.computeVertexNormals()
const turf=texture(1024,192,(q,w,h)=>{
 q.fillStyle='#94bd30';q.fillRect(0,0,w,h)
 for(let i=0;i<10;i++){q.fillStyle='#85b52d';q.fillRect(i*w/10,0,w/20,h)}
 for(let i=0;i<40000;i++){
  q.fillStyle=i%2?'#18320829':'#f8ffd735'
  q.fillRect((i*31.11279)%w,(i*11.729+Math.sin(i)*30)%h,1.35,1.65)
 }
})
object(course,turfGeo,mat(0xffffff,.88,.01,{map:turf}),0,0,0)
function cap(t){
 const c=putt.getPointAt(t),f=putt.getTangentAt(t),points=[]
 cyl(course,greens[3],c.x,1.473,c.z,.87,.155,0,.87,64)
 for(let j=1;j<24;j++){
  const a=P*j/24,cs=Math.cos(a)*(t?1:-1)*.865,sn=Math.sin(a)*(t?1:-1)*.865
  points.push([c.x+f.z*cs+f.x*sn,1.633,c.z-f.x*cs+f.z*sn])
 }
 return points
}
const fence=[...railA,...cap(1),...railB.reverse(),...cap(0)]
function circuit(points,m,r,n=176){
 const path=new T.CatmullRomCurve3(points.map(p=>V(...p)),true)
 add(course,new T.TubeGeometry(path,n,r,10,true),m,0,0,0)
}
circuit(fence,maple,.086)
circuit(fence.map(([x,y,z])=>[x,y-.126,z]),planks,.122)
const trim=Array.from({length:96},(_,i)=>[6.465*Math.cos(Q*i/96),1.388,3.467*Math.sin(Q*i/96)])
circuit(trim,maple,.079)
circuit(trim.map(([x,,z])=>[x,.692,z]),gold,.053)
for(let i=0;i<3;i++){
 const x=3.065+.423*i,z=1.91-.128*i
 for(const s of [-1,1])box(course,white,x,1.566,z+s*.116,.31,.021,.073,.01,0,.295+s*.64,0)
}
for(let i=0;i<6;i++){
 const x=2.682+.52*i,z=-1.567-.32*Math.sin(i*.63)
 bush(course,x,1.386,z,.377+.1*Math.sin(i*4),i%2?field:sage,i%2)
 if(i===2||i===4)tree(course,x,1.374,z-.241,.707+i*.036,true)
}
cyl(course,deep,5.283,1.566,-.517,.271,.032)
tor(course,white,5.283,1.591,-.517,.271,.036,true)
cyl(course,white,5.484,2.732,-.77,.046,2.31)
cyl(course,red,5.484,2.79,-.77,.048,.434)
ball(course,honey,5.484,3.9,-.77,.193)
const pinBase=painted(course)
for(const y of [3.036,3.731]){
 cyl(pinBase,metal,5.484,y,-.77,.064,.077,0,.064,14)
 tor(pinBase,navy,5.485,y-.053,-.77,.049,.012,true)
}
for(let j=0;j<14;j++){
 const a=.54+j*.065
 const u=6.492*Math.cos(a),v=3.544*Math.sin(a)
 const mount=group(pinBase,u,1.03,v)
 mount.rotation.y=Math.atan2(.592*Math.cos(a),Math.sin(a))
 box(mount,planks,0,0,0,.118,.647,.169,.039)
 for(let y of [.243,-.231])cyl(mount,metal,0,y,.079,.052,.052,2,.052,12)
}
const flagCloth=new T.PlaneGeometry(1,1,20,2)
const silk=mat(0xea2711,.55,.012,{side:T.DoubleSide})
const pin=object(course,flagCloth,silk,5.502,3.79,-.77)
pin.frustumCulled=false
function breeze(s){
 const a=flagCloth.attributes.position
 for(let i=0;i<=20;i++){
  const u=i/20,crest=7.3*u-s*3.42
  for(let j=0;j<3;j++){
   a.setXYZ(j*21+i,1.166*u,-.399+.397*(1-j)*(1-.98*u)+u*.034*Math.cos(crest),Math.sin(crest)*.149*u+.083*u*Math.sin(s*1.868))
  }
 }
 a.needsUpdate=true;flagCloth.computeVertexNormals()
}
const puttBall=pivot(course),puttShadow=pivot(course)
ball(puttBall,white,0,0,0,.433)
pool(puttShadow,0,0,0,.81,.656)
for(let i=0;i<3;i++)tree(course,-3.131+.995*i,1.356,-2.136,.967,i!==1)
for(let k=0;k<5;k++)bush(course,-1.441+k*1.118,1.413,-.055,.419,k%2?field:sage,true)
for(let x of [67,72,77,96,100])addCloud(x,7+rand()*1.912,-17-rand()*4,.8+rand()*.34)
// A short footpath ties the flag green into the foot of the final bridge.
const walk=group(root,dockX(83.094),0,-4.914)
for(let i=0;i<9;i++){
 const f=i/8,y=1.262-f*.999
 box(walk,maple,.31*i,y,-.079+.64*f*f,.302,.146,1.058,.045,0,-.43*f)
 for(let s of [-1,1])cyl(walk,planks,.31*i,y*.49,-.079+.64*f*f+.38*s,.086,y)
}
for(let s of [-1,1]){
 const edge=[]
 for(let i=0;i<=8;i++){
  const f=i/8,pt=[i*.31,1.79-.999*f,-.079+.64*f*f+s*.501]
  edge.push(pt)
  if(i%2===0)cyl(walk,gold,pt[0],pt[1]-.244,pt[2],.049,.578)
 }
 tube(walk,yellow,edge,.056)
}
for(let x of [84.46,85.746,86.54]){
 const park=island(dockX(x),-7.12+(x-84)*.41,1.295,.862,false)
 tree(park,.243,0,-.44,1.208,true)
 bush(park,-.292,.033,.433,.612,sage,true)
}
// The blue aqueduct meanders behind the lighthouse, out of sight beyond the bend.
const upper=new T.CatmullRomCurve3([
 V(1.772,2.055,.274),V(1.57,2.129,-3.623),V(.823,2.18,-6.63),V(-.389,2.343,-9.83),
 V(-3.258,2.769,-11.909),V(-5.456,3.056,-14.47),V(-4.92,3.406,-17.765),V(-.875,3.982,-20.033),V(1.317,4.802,-24.681),V(-.465,5.427,-28.724),V(-8.64,5.27,-35.94),V(-6.817,5.01,-45)
])
const spray=[]
for(let index of [0,92]){
 const viaduct=group(root,dockX(index),0,0),num=226
 // Give the head of the canal a visible source, including the side view
 // from the green. The channel runs into a masonry portal under a wooded hill.
 const head=group(viaduct,-7.41,.02,-40.57)
 head.rotation.y=-.19
 ball(head,greens[0],0,1.189,-3.2,15.78,12.49,8.23)
 for(let side of [-1,1]){
  ball(head,greens[1],4.912*side,1.37,-.61,6.38,7.73,6.46)
  tree(head,4.723*side,4.153,-.22,1.644,true)
  tree(head,6.282*side,3.675,-.06,1.066,true)
  box(head,planks,1.552*side,3.257,1.187,.586,6.49,1.68,.142)
 }
 tree(head,-1.419,6.253,-2.47,1.116,true)
 tree(head,1.09,6.323,-2.11,1.513,true)
 box(head,milk,0,6.429,1.382,4.049,.74,1.898,.169)
 box(head,red,0,6.851,1.382,4.204,.273,2.031,.116)
 box(head,deep,0,5.485,.579,2.695,1.606,.192,.081)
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
 // Edge vertices land inside the river at the local bank, even on the
 // outside of the bend. The lip and aqueduct share one continuous mesh.
 const [mouth,cross]=frameAt(0)
 const impact=x=>river(x)-half+.304
 const sheet=new T.BufferGeometry(),points=[],uv=[],ix=[]
 const cols=44,rows=30
 for(let i=-rows;i<=num;i++){
  const [c,d]=i>0?frameAt(i/num):[mouth,cross]
  const f=Math.max(0,-i/rows)
  for(let j=0;j<=cols;j++){
   const u=j/cols,p=c.clone().addScaledVector(d,(u-.5)*2.126)
   if(i<0){
    p.z=mix(p.z,impact(p.x),f)
    p.y=mix(p.y,waterY-.103,f*f)
   }
   points.push(p.x,p.y,p.z);uv.push(i>0?i*.23:-f,u)
   if(i>-rows&&j>0){
    const n=points.length/3-1
    ix.push(n-cols-2,n-1,n,n-cols-2,n,n-cols-1)
   }
  }
 }
 sheet.setAttribute('position',new T.Float32BufferAttribute(points,3))
 sheet.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
 sheet.setAttribute('flow',new T.Float32BufferAttribute(new Float32Array(points.length/3).fill(1),1))
 sheet.setIndex(ix)
 object(viaduct,sheet,waterM,0,0,0,1,1,1,0,0,0,false)
 // The two cheeks of the sluice follow the fall on each side.
 for(const side of [-1,1]){
  const p=mouth.clone().addScaledVector(cross,side*1.125)
  const path=[]
  for(let j=0;j<=18;j++){
   const f=j/18
   path.push([p.x,mix(p.y+.056,waterY-.06,f*f),mix(p.z,impact(p.x)-.043,f)])
  }
  tube(viaduct,blue,path,.089,24)
  const lower=path.map(([x,y,z])=>[x,y-.157,z])
  tube(viaduct,royal,lower,.106,24)
  const dz=impact(p.x)-p.z
  box(viaduct,milk,p.x,1.075,p.z+dz*.354,.176,.881,dz*.774,.075)
 }
 const mist=new T.InstancedMesh(bead,new T.MeshBasicMaterial({color:0xe0fbff}),96)
 mist.frustumCulled=false;viaduct.add(mist);spray.push(mist)
 for(let s of [-1,1]){
  strip(s*1.047,s*1.204,.146,.146,blue)
  strip(s*1.211,s*1.211,-.411,.139,blue)
  strip(s*1.063,s*1.063,-.099,.143,royal)
  strip(s*1.178,s*1.178,-.675,-.377,milk)
 }
 for(let j=0;j<20;j++){
  const [a]=frameAt(j===0?.002:j/20),[b]=frameAt((j+1)/20),w=a.distanceTo(b)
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
await yieldFrame()
// Miniature harbor crew. Feet at y=0, faces toward +Z. Only the parts
// that can move independently get a joint. Poses share the existing clock.
const faces=[],skin=mat(0xf8af72),sunTan=mat(0xbc633e),rose=mat(0xe16d49),coffee=mat(0x462422)
const tealCoat=mat(0x008885),denim=mat(0x143e77)
function limb(g,m,a,b,r){
 strut(g,m,a,b,r)
 ball(g,m,...a,2*r);ball(g,m,...b,2*r)
}
function sailor(parent,x,y,z,scale,yaw,job,shirt,overalls,tone=skin){
 const captain=job==='captain',angler=job==='fishing',director=job==='film'
 const g=painted(parent,x,y,z)
 g.scale.setScalar(scale);g.rotation.y=yaw
 const head=painted(g,0,.847,0)
 for(const k of [-1,1]){
  const u=k*.126
  if(angler){
   limb(g,denim,[u,.424,.015],[u,.414,.31],.107)
   limb(g,denim,[u,.414,.31],[u,.183,.335],.096)
  }else limb(g,overalls,[u,.154,.004],[u,.434,0],.109)
  const boot=group(g,u,.105,angler?.351:.007);boot.rotation.y=k*.133
  cyl(boot,navy,0,.043,0,.112,.155,0,.121,16)
  box(boot,rubber,0,-.04,.049,.235,.109,.329,.054)
  box(boot,navy,0,.008,.081,.23,.137,.289,.065)
  cyl(boot,angler?yellow:overalls,0,.124,0,.122,.053,0,.122,16)
  box(boot,denim,0,.006,.152,.207,.113,.149,.05)
  for(let j=0;j<2;j++)box(boot,angler?honey:cloth,0,.073,.128+.037*j,.126,.017,.018,.007,.103,0,k*.068)
 }
 box(g,shirt,0,.602,.002,.47,.481,.39,.142)
 box(g,overalls,0,.469,0,.486,.232,.406,.106)
 if(captain||director){
  for(const k of [-1,1]){
   for(let i=0;i<2;i++)ball(g,metal,k*.069,.526+i*.091,.209,.038)
   box(g,captain?navy:pine,k*.069,.726,.191,.071,.186,.034,.014,0,0,-k*.462)
   box(g,captain?honey:cloth,k*.193,.788,.029,.108,.052,.213,.024,0,0,-k*.213)
  }
  cyl(g,navy,0,.471,0,.245,.055,0,.245,20)
  box(g,metal,0,.472,.236,.09,.059,.027,.009)
 }else{
  box(g,overalls,0,.577,.184,.303,.16,.059,.028)
  box(g,job==='golf'?bark:deep,0,.541,.213,.172,.104,.028,.014)
  box(g,overalls,0,.541,.229,.16,.088,.016,.008)
  box(g,milk,.041,.573,.241,.041,.013,.006,.002)
  for(let k of [-1,1]){
   box(g,overalls,k*.119,.72,.192,.071,.205,.04,.02,0,0,-k*.232)
   ball(g,yellow,k*.116,.645,.224,.042)
  }
 }
 const neck=shirt===red||captain?white:red
 cyl(g,neck,0,.832,0,.219,.076,0,.225,20)
 if(captain||job==='golf'){
  for(let k of [-1,1])box(g,neck,.065*k,.78,.195,.114,.082,.048,.018,.049,0,k*.5)
 }else{
  add(g,bead,red,-.117,.779,.201,.102,.186,.051,0,-.37,-.61)
  ball(g,redD,-.086,.821,.203,.091,.088,.092)
 }
 // Carved hair, cheek paint tangent to the face and an independent
 // eyelid joint. The pupils keep their catchlights as the head turns.
 const hair=angler?mat(0x614135):captain?rubber:job==='golf'?bark:coffee
 ball(head,tone,0,.244,.021,.635,.59,.571)
 ball(head,hair,0,.277,-.086,.661,.543,.485)
 for(let j=0;j<7;j++){
  const a=(j-3)*.402
  add(head,bead,hair,.273*Math.sin(a),.187+.024*Math.cos(j*4),-.243*Math.cos(a)-.04,.15,.191,.132,.072,-a,.203*Math.cos(j))
 }
 const eyes=painted(head,0,.249,0)
 faces.push({head,eyes,phase:job==='fishing'?1.18:faces.length*2.46,job})
 const blush=mat(tone===skin?0xf88764:0xd87555)
 for(let k of [-1,1]){
  ball(head,tone,k*.299,.204,0,.128,.15,.135)
  ball(head,blush,k*.33,.204,.041,.061,.077,.043)
  add(head,bead,hair,k*.271,.296,.079,.088,.16,.114,.178,k*.179,.069*k)
  ball(eyes,black,k*.123,0,.287,.069,.089,.047)
  ball(eyes,white,k*.123-.007,.017,.308,.018)
  const h=.321+(k>0&&director?.015:0)
  tube(head,hair,[[k*.083,h,.286],[k*.119,h+.014,.273],[k*.168,h-.002,.252]],.012,8)
  add(head,bead,blush,k*.191,.172,.238,.083,.039,.011,-.228,k*.661,0)
 }
 ball(head,tone,0,.179,.301,.089,.077,.082)
 if(angler||captain){
  if(angler){
   ball(head,hair,0,.049,.121,.513,.233,.378)
   for(let j=-3;j<=3;j++){
    const a=.399*j
    ball(head,hair,.233*Math.sin(a),.04+.033*Math.abs(j),.193*Math.cos(a)+.075,.136,.123,.126)
   }
  }
  for(let k of [-1,1])add(head,bead,hair,k*.065,.134,.298,.169,.065,.062,0,k*.26,-k*.236)
 }else{
  tube(head,coffee,[[-.058,.128,.277],[0,.107,.273],[.058,.128,.277]],.012,8)
  for(let j=-1;j<=1;j++)add(head,bead,hair,.144*j,.405,.203,.192,.078,.084,0,.5*j,-.244)
 }
 if(angler){
  // Rolled ribbing with a sewn patch and wool pom.
  ball(head,red,0,.476,-.009,.685,.429,.647)
  tor(head,redD,0,.411,-.005,.316,.061,true)
  for(let i=0;i<34;i++){
   const a=i*Q/34
   add(head,bead,red,.344*Math.sin(a),.414,.345*Math.cos(a)-.005,.077,.135,.059,0,a,.088)
  }
  box(head,cloth,-.041,.415,.366,.141,.091,.021,.01,0,-.105)
  box(head,deep,-.041,.416,.381,.06,.024,.008,.003,0,-.105)
  ball(head,tomato,0,.717,0,.171)
 }else if(captain){
  ball(head,navy,0,.399,.209,.657,.077,.493)
  ball(head,honey,0,.397,.218,.591,.021,.486)
  cyl(head,navy,0,.442,0,.345,.105,0,.344,32)
  cyl(head,white,0,.536,0,.348,.125,0,.397,36)
  ball(head,white,0,.595,0,.79,.134,.779)
  tor(head,metal,0,.432,0,.344,.012,true)
  cyl(head,metal,0,.513,.364,.104,.051,2)
  cyl(head,navy,0,.513,.395,.083,.019,2)
  tor(head,honey,0,.552,.414,.016,.007)
  box(head,honey,0,.504,.414,.015,.074,.011,.004)
  tube(head,honey,[[-.05,.507,.414],[-.037,.484,.414],[0,.47,.414],[.037,.484,.414],[.05,.507,.414]],.008,8)
  for(let k of [-1,1])ball(head,metal,k*.311,.438,.157,.062)
 }else{
  const hat=director?navy:job==='golf'?white:yellow
  ball(head,hat,0,.434,0,.718,.375,.693)
  ball(head,hat,0,.401,.217,.656,.072,.482)
  tor(head,hat,0,.411,0,.332,.027,true)
  if(job==='cargo'){
   for(const k of [-1,1])box(head,honey,k*.086,.564,0,.058,.136,.417,.027)
   box(head,navy,0,.498,.332,.135,.072,.027,.012)
   for(let k of [-1,1])box(head,milk,k*.027,.497,.348,.026,.055,.008,0,0,0,-.439)
  }else{
   ball(head,hat,0,.63,0,.091,.055,.096)
   for(let k of [-1,1]){
    tube(head,director?denim:cloth,[[0,.622,0],[k*.082,.593,.153],[k*.139,.54,.252],[k*.189,.451,.287]],.009,8)
   }
   if(director){
    // Studio headset with a boom and an embroidered play mark.
    for(let k of [-1,1]){
     cyl(head,black,k*.352,.232,-.015,.111,.087,1)
     cyl(head,red,k*.401,.232,-.015,.081,.029,1)
     cyl(head,metal,k*.42,.232,-.015,.041,.021,1)
     tube(head,rubber,[[k*.366,.281,0],[k*.365,.48,0],[k*.255,.584,0],[0,.647,0]],.025,12)
    }
    tube(head,navy,[[-.387,.228,.023],[-.378,.154,.178],[-.305,.109,.251],[-.154,.113,.312]],.013,12)
    ball(head,rubber,-.147,.113,.312,.069,.048,.048)
    const mark=new T.Shape()
    mark.moveTo(-.037,-.05);mark.lineTo(.05,0);mark.lineTo(-.037,.05);mark.closePath()
    extr(head,tomato,mark,0,.516,.333,.018,.006)
   }else{
    box(head,red,-.031,.519,.329,.013,.11,.016,.006)
    box(head,red,.006,.547,.329,.072,.041,.014,.006,-.053,-.122)
    ball(head,hair,0,.254,-.328,.206,.142,.147)
    ball(head,hair,0,.224,-.405,.225,.209,.256)
    tor(head,red,0,.249,-.342,.091,.014)
   }
  }
 }
 function arm(k,elbow,hand,jointed=false){
  const p=jointed?painted(g):g,a=[k*.226,.727,.005]
  limb(p,shirt,a,elbow,.092)
  limb(p,shirt,elbow,hand,.081)
  const cuff=elbow.map((v,i)=>mix(v,hand[i],.707))
  const band=cuff.map((v,i)=>mix(v,elbow[i],.248))
  strut(p,captain?honey:job==='golf'?white:overalls,band,cuff,.088)
  ball(p,tone,...hand,.181,.188,.17)
  ball(p,tone,hand[0]-k*.054,hand[1]+.043,hand[2]+.038,.081,.106,.086)
  return p
 }
 return {g,head,arm}
}
// Keep one hand on the bow rail as the other greets the people on shore.
const skipper=sailor(boat,.903,.531,0,.711,.686,'captain',denim,navy)
skipper.arm(-1,[-.419,.517,.183],[-.493,.211,.429])
const wave=painted(skipper.g,.22,.725,.005)
limb(wave,denim,[0,0,0],[.193,-.009,.121],.095)
limb(wave,denim,[.193,-.009,.121],[.271,.213,.169],.089)
strut(wave,honey,[.246,.136,.152],[.263,.192,.165],.096)
ball(wave,skin,.277,.298,.166,.174,.21,.159)
ball(wave,skin,.202,.286,.206,.075,.096,.091)
const fittings=painted(boat)
for(let side of [-1,1]){
 // Port trim, porthole reflections, rub rail and cabin roof edging.
 box(fittings,redD,.146,1.395,side*.497,1.003,.043,.066,.021)
 box(fittings,navy,.149,1.056,side*.514,.874,.054,.044,.021)
 for(let j=0;j<3;j++)ball(fittings,sky,-.52+j*.397,.818,side*.626,.046,.04,.016)
 strut(fittings,metal,[-1.09,.536,side*.515],[-1.09,.697,side*.515],.019)
 strut(fittings,milk,[-1.09,.698,side*.515],[-.772,.698,side*.585],.022)
}
strut(fittings,milk,[-1.09,.698,-.515],[-1.09,.698,.515],.021)
cyl(fittings,blue,1.221,.548,0,.067,.127)
cyl(fittings,navy,1.221,.614,0,.089,.045)
for(let j=0;j<3;j++)tor(fittings,cloth,1.22,.53+.026*j,0,.094,.015,true)
const docks=[]
function fishingPier(offset){
 const p=group(root,offset-1.05,1.439,-1.314)
 p.rotation.y=.465
 for(let i=0;i<8;i++)box(p,i%3?maple:wood,0,-.059,-.107-i*.209,1.655,.112,.202,.018)
 const frame=painted(p)
 for(let k of [-1,1]){
  box(frame,planks,k*.622,-.17,-.835,.158,.151,1.724,.028)
  for(let z of [-.098,-1.449]){
   cyl(frame,bark,k*.755,-.584,z,.091,1.607)
   cyl(frame,maple,k*.755,.229,z,.094,.045)
   for(let i=0;i<3;i++)tor(frame,cloth,k*.755,.091+i*.042,z,.094,.023,true)
  }
  tube(frame,cloth,[[k*.755,.146,-.092],[k*.755,.064,-.75],[k*.755,.146,-1.443]],.025,14)
 }
 // The tackle box doubles as a seat. The boots overhang the end plank.
 box(frame,tealCoat,-.153,.185,-.212,.611,.351,.442,.051)
 box(frame,cloth,-.153,.366,-.212,.659,.092,.47,.037)
 box(frame,metal,-.153,.297,.017,.105,.117,.034,.015)
 const a=sailor(p,-.153,.127,-.187,.888,0,'fishing',yellow,tealCoat)
 a.arm(-1,[-.258,.54,.195],[.137,.611,.451])
 a.arm(1,[.312,.478,.204],[.22,.59,.462])
 const rod=painted(p,.04,.65,.224)
 tube(rod,denim,[[-.069,-.051,-.216],[.066,.112,.281],[.125,.475,.813],[.209,.613,1.273],[.254,.552,1.55]],.022,18)
 strut(rod,bark,[-.069,-.051,-.216],[.066,.112,.281],.035)
 cyl(rod,metal,.094,.046,.228,.081,.118,1)
 cyl(rod,deep,.161,.046,.228,.061,.024,1)
 ball(rod,red,.254,.552,1.55,.068)
 const line=painted(p),float=painted(p)
 cyl(line,navy,0,-.5,0,.009,1,0,.009,7)
 ball(float,white,0,.012,0,.168,.192,.168)
 cyl(float,red,0,.09,0,.077,.084,0,.041,16)
 cyl(float,red,0,.158,0,.018,.1)
 const ring=painted(p);tor(ring,white,0,0,0,.182,.012,true)
 // Enamel bucket with a handle and a fish peeking out.
 const tin=group(frame,.446,.014,-.363)
 cyl(tin,blue,0,.184,0,.171,.35,0,.224,24)
 tor(tin,milk,0,.351,0,.215,.021,true);cyl(tin,deep,0,.362,0,.195,.012)
 tube(tin,metal,[[-.207,.319,0],[-.146,.534,-.065],[0,.599,-.089],[.146,.534,-.065],[.207,.319,0]],.014,14)
 for(let k of [-1,1])add(tin,bead,sky,k*.052,.43,.02,.084,.186,.079,0,0,-k*.68)
 docks.push({rod,line,float,ring})
}
fishingPier(0);fishingPier(dockX(92))
// The game pier has a loading bay, a porter's trolley and two window boxes.
const porter=sailor(games,3.038,.01,.551,.983,-.431,'cargo',mint,denim,sunTan)
pool(games,3.038,.01,.604,1.11,1.03)
const parcel=painted(porter.g,0,.573,.483)
box(parcel,wood,0,0,0,.582,.454,.431,.042)
for(let k of [-1,1]){
 box(parcel,red,k*.174,0,0,.056,.467,.442,.012)
 porter.arm(k,[k*.353,.491,.157],[k*.301,.533,.372])
}
box(parcel,white,.018,.044,.217,.17,.122,.019,.009,0,0,-.106)
for(let j=0;j<2;j++)box(parcel,navy,.014,.051-j*.033,.229,.101-.03*j,.012,.009,0,0,0,-.106)
const trolley=painted(games,13.54,.007,1.377)
trolley.rotation.y=.573
for(const k of [-1,1]){
 cyl(trolley,navy,k*.347,.193,0,.185,.114,1)
 cyl(trolley,metal,k*.407,.193,0,.084,.036,1)
 strut(trolley,red,[k*.242,.172,.017],[k*.242,1.625,-.424],.044)
 strut(trolley,rubber,[k*.242,1.625,-.424],[k*.242,1.678,-.577],.061)
}
box(trolley,red,0,.223,.254,.619,.09,.639,.024,.269)
for(let i=0;i<2;i++){
 const p=group(trolley,0,.501+i*.471,.183-i*.126)
 p.rotation.x=.269
 box(p,i?yellow:tealCoat,0,0,0,.655,.465,.507,.046)
 for(let k of [-1,1])box(p,milk,k*.155,0,0,.036,.482,.518,.009)
}
pool(games,13.54,.01,1.54,1.26,1.254)
function flowers(parent,x,z,y=0){
 const boxwood=painted(parent,x,y,z)
 for(let i=0;i<3;i++)box(boxwood,i===1?wood:planks,0,.085+.138*i,0,1.045,.135,.762,.036)
 for(const k of [-1,1]){
  box(boxwood,navy,k*.408,.225,0,.072,.468,.775,.019)
  for(let j=0;j<2;j++)ball(boxwood,metal,k*.408,.115+.246*j,.394,.05)
 }
 for(let i=0;i<7;i++){
  let x=.273*Math.sin(i*3.71),z=.204*Math.cos(i*2.16)
  const h=.607+.155*Math.sin(i*4.12)
  ball(boxwood,i%2?pine:field,x,.496,z,.477,.377,.371)
  const flower=group(boxwood,x,h+.073,z);flower.rotation.set(.558+i*.144,.13,.116*i)
  for(let k=0;k<5;k++)ball(flower,i%3===2?tomato:white,.082*Math.cos(k*Q/5),0,.082*Math.sin(k*Q/5),.113,.096,.113)
  ball(flower,honey,0,.051,0,.091)
 }
}
flowers(games,-2.25,1.465)
flowers(games,18.91,1.364)
await yieldFrame()
// A slate in the camera operator's hands marks the two takes.
const appleBox=group(cinema,-3.78,0,1.568)
box(appleBox,wood,0,.21,0,.857,.42,.877,.045)
box(appleBox,maple,0,.424,0,.91,.057,.937,.023)
box(appleBox,bark,0,.223,.441,.301,.087,.012,.006)
const op=sailor(appleBox,0,.451,0,1.013,.244,'film',tealCoat,navy)
pool(appleBox,0,.451,0,.853,.843)
op.arm(-1,[-.309,.484,.203],[-.292,.465,.462])
limb(op.g,tealCoat,[.226,.727,.005],[.346,.683,.178],.092)
const forearm=painted(op.g,.346,.683,.178)
cyl(forearm,tealCoat,0,.5,0,.082,1,0,.075,16)
const wrist=V(),upArm=V(0,1,0)
const slate=group(op.g,0,.56,.422)
box(slate,navy,0,0,0,.608,.343,.074,.017)
for(let k=0;k<3;k++)box(slate,milk,0,-.124+.061*k,.04,.456,.016,.008,0)
const clap=painted(slate,-.288,.161,0)
for(let i=0;i<2;i++){
 const b=i?clap:group(slate,-.288,.066,0)
 box(b,black,.288,.047,0,.598,.093,.08,.01)
 for(let k=0;k<4;k++)box(b,white,.062+k*.146,.047,.043,.065,.091,.01,.003,0,0,i?.434:-.434)
}
cyl(slate,metal,-.28,.179,.053,.034,.034,2)
ball(clap,skin,.527,.046,0,.186,.17,.188)
// A spectator just outside the rail watches the last putt.
const golfer=sailor(course,4.014,1.394,-.552,.917,.812,'golf',red,cloth,sunTan)
pool(course,4.014,1.39,-.552,1.154,1)
golfer.arm(-1,[-.283,.509,.16],[-.064,.551,.383])
golfer.arm(1,[.299,.524,.191],[.067,.635,.376])
strut(golfer.g,navy,[.121,.761,.376],[-.091,.478,.413],.033)
strut(golfer.g,metal,[-.088,.486,.413],[-.384,.059,.479],.021)
box(golfer.g,navy,-.378,.059,.503,.091,.094,.222,.026)
const caddy=painted(course,3.463,1.394,-.457)
tube(caddy,bark,[[.16,.623,0],[.285,.516,0],[.305,.351,0],[.185,.147,0]],.029,13)
box(caddy,milk,0,.366,.261,.198,.033,.017,.008)
cyl(caddy,honey,.078,.322,.283,.027,.036,2,.027,12)
cyl(caddy,deep,0,.375,0,.206,.726,0,.224,24)
for(let y of [.151,.582,.739])tor(caddy,white,0,y,0,.208,.017,true)
box(caddy,red,0,.329,.18,.283,.326,.172,.066)
for(let i=0;i<3;i++){
 const x=(i-1)*.142,z=i===1?.055:-.045,y=1.011+.116*i
 strut(caddy,metal,[x*.47,.625,z],[x*1.27,y,z],.024)
 box(caddy,navy,x*1.27+.041,y,z,.172,.096,.109,.039,.118,i*.453,-.16)
}

await yieldFrame()
// Gull bodies and tapered, two-tone wings. A slow downstroke and glide
// stay inside the open strip of sky to the side of the lantern room.
const gulls=[]
function gull(root,x,y,z,scale,yaw,phase,rest=false){
 const g=painted(root,x,y,z)
 g.scale.setScalar(scale);g.rotation.y=yaw
 ball(g,white,0,0,0,.62,.332,.302)
 ball(g,white,.218,.142,0,.275,.272,.267)
 box(g,gold,.381,.119,0,.192,.084,.112,.039,0,0,-.134)
 for(let k of [-1,1])ball(g,black,.271,.185,k*.115,.052)
 add(g,bead,white,-.283,.067,0,.304,.087,.235,0,0,-.225)
 const wings=[]
 for(let k of [-1,1]){
  if(rest){
   add(g,bead,navy,-.195,.048,k*.113,.394,.097,.07,0,0,-.162)
   ball(g,milk,-.082,.019,k*.122,.419,.169,.116)
   cyl(g,gold,0,-.167,k*.088,.024,.138)
   ball(g,gold,.031,-.224,k*.088,.122,.047,.06)
  }else{
   const wing=painted(g,-.025,.032,k*.07)
   // The tips sweep back from the leading edge.
   const shape=new T.Shape()
   shape.moveTo(-.182,0);shape.quadraticCurveTo(-.147,.442,-.284,.827)
   shape.quadraticCurveTo(.216,.448,.164,0);shape.closePath()
   extr(wing,white,shape,0,0,0,.043,.015,k*H)
   const tip=new T.Shape()
   tip.moveTo(-.246,.643);tip.lineTo(-.364,.905);tip.quadraticCurveTo(-.156,.783,-.092,.619);tip.closePath()
   extr(wing,navy,tip,0,.009,0,.054,.009,k*H)
   wings.push(wing)
  }
 }
 if(!rest)gulls.push({g,wings,x,y,z,yaw,phase})
}
function beaconDetails(g){
 const kit=painted(g)
 // Bell on a wall bracket, with a pull and a contrasting clapper.
 const chime=group(kit)
 chime.rotation.y=-.708
 box(chime,navy,0,1.283,1.066,.151,.306,.07,.019,.115)
 strut(chime,bark,[0,1.379,1.062],[0,1.379,1.442],.04)
 cyl(chime,navy,0,1.294,1.371,.024,.118)
 cyl(chime,metal,0,1.161,1.371,.12,.235,0,.059,16)
 tor(chime,honey,0,1.049,1.371,.121,.021,true)
 ball(chime,navy,0,1.011,1.371,.075)
 strut(chime,cloth,[0,.989,1.37],[0,.753,1.37],.016)
 ball(chime,red,0,.742,1.37,.071)
}
for(const g of [lightIsland,farLight]){
 beaconDetails(g)
 gull(g,-2.994,4.377,.673,.886,-.514,1.39)
 gull(g,-4.658,5.045,-.083,.711,-.412,2.92)
}
gull(games,24.128,1.566,1.651,.977,-.377,0,true)
gull(cinema,6.265,2.366,.922,.994,2.63,0,true)
// Place fenders, ladders and spare lines between the actual dock piles.
function wharf(g,x,z,style){
 const a=painted(g,x,0,z)
 if(style==='ladder'){
  for(let side of [-1,1]){
   const u=side*.281
   tube(a,metal,[[u,-1.23,.112],[u,-.134,.117],[u,.187,.094],[u,.254,-.072],[u,.178,-.206],[u,0,-.226]],.043,19)
   for(let y of [-.317,-.892])strut(a,navy,[u,y,-.194],[u,y,.119],.047)
  }
  for(let j=0;j<5;j++)strut(a,metal,[-.291,-.157-j*.244,.127],[.291,-.157-j*.244,.127],.043)
 }else if(style==='fender'){
  for(let k of [-1,1]){
   const u=k*.391
   tor(a,rubber,u,-.438,.059,.221,.077)
   tube(a,cloth,[[u,-.273,.157],[u,-.206,.037],[u,.007,-.032],[u,.037,-.234]],.031,12)
   box(a,metal,u,.033,-.238,.12,.083,.149,.026)
  }
 }else{
  const post=group(a,0,0,-.16)
  cyl(post,deep,0,.299,0,.073,.614)
  cyl(post,honey,0,.628,0,.109,.094)
  tor(a,red,0,.336,.026,.296,.076)
  for(let j=0;j<4;j++){
   const b=group(a,0,.336,.026)
   b.rotation.z=(j+.5)*H
   cyl(b,white,.296,0,0,.078,.124)
  }
  for(let j=0;j<3;j++)tor(a,cloth,.623,.045+.059*j,-.316,.216,.036,true)
  tube(a,cloth,[[.461,.177,-.453],[.357,.074,-.311],[.227,.045,-.179],[.085,.046,-.106]],.03,16)
 }
}
for(const [g,z,x,kind] of [
 [games,2.93,-8.381,'fender'],[games,2.93,1.828,'ladder'],[games,2.93,12.169,'fender'],[games,2.93,22.214,'ladder'],
 [chart,2.631,-4.01,'fender'],[chart,2.631,1.968,'ladder'],[chart,2.631,5.984,'fender'],
 [cinema,2.88,-5.743,'fender'],[cinema,2.88,-.959,'ladder'],[cinema,2.88,4.79,'ring'],
 [bench,2.964,-3.61,'fender'],[bench,2.964,1.38,'ladder'],[bench,2.964,4.353,'ring'],
 [yard,3.295,-6.514,'ring'],[yard,3.295,-2.742,'fender'],[yard,3.295,4.727,'ladder']
])wharf(g,x,z,kind)
// Low garden landings give the near stair a destination. Keep tall
// objects outside the sightline down the middle of the opening span.
function landing(x,side,i){
 const site=group(root,x,0,river(x)+6.375)
 pool(site,.386*side,0,0,6.353,4.846)
 const a=painted(site)
 const bank=group(a,.388*side,0,0);bank.scale.set(2.25,1,1.771)
 cyl(bank,maple,0,.061,0,1,.122,0,.992,52)
 cyl(bank,field,0,.124,0,.986,.081,0,.97,52)
 for(let n=0;n<7;n++){
  const t=n/6
  box(a,n%3?milk:rocks[2],side*t*t*.894,.182,-1.149+t*2.076-.11*t*t,.924,.092,.311,.04,0,.688*t*side)
 }
 for(let n=0;n<16;n++){
  const f=Q*n/16
  const x=side*(.388+Math.cos(f)*2.082),z=1.586*Math.sin(f)
  if(z<-.56&&Math.abs(x)<.825)continue
  add(a,stone,rocks[(i+n)%4],x,.143,z,.547,.347+.061*Math.sin(f*7),.369,0,H-f*side,.08)
 }
 for(let [x,z,r] of [[-1.09,-.665,.334],[-.946,.4,.552],[-.31,.978,.413],[.399,1.334,.298],[1.29,-.914,.433],[1.811,-.315,.548],[2.061,.334,.332],[1.831,.811,.341]]){
  const b=group(a,x*side,.161,z)
  for(let j=0;j<5;j++){
   const u=r*.563*Math.sin(j*2.39),v=r*.534*Math.cos(j*2.39)
   add(b,bead,[sage,field,pine][j%3],u,r*.285,v,r*1.178,r*(.967+.225*Math.sin(j)),r*1.223)
  }
  for(let j=0;j<3;j++)ball(b,j===i%3?honey:milk,(j-1)*r*.44,r*(.862+.111*Math.sin(j)),r*.226*Math.sin(j*4.29),.097)
 }
 const lamp=group(a,.911*side,.169,-.62)
 cyl(lamp,navy,0,.125,0,.149,.243,0,.116,16)
 cyl(lamp,denim,0,.642,0,.073,1.022,0,.055,16)
 for(let y of [.255,1.102])cyl(lamp,metal,0,y,0,.091,.068,0,.091,16)
 cyl(lamp,navy,0,1.173,0,.155,.097,0,.203,16)
 cyl(lamp,lit,0,1.392,0,.152,.364,0,.177,12)
 for(let j=0;j<4;j++){
  const f=j*H
  cyl(lamp,navy,.154*Math.cos(f),1.39,.154*Math.sin(f),.019,.382,0,.018,8)
 }
 cyl(lamp,navy,0,1.631,0,.245,.161,0,.072,20)
 ball(lamp,metal,0,1.737,0,.135)
 const tuft=group(a,side*1.833,.158,-.318)
 cyl(tuft,bark,0,.458,0,.095,.934,0,.076,12)
 for(let j=0;j<3;j++){
  const r=.523-j*.087,h=(.88+i*.017)
  add(tuft,fir,greens[[4,0,1][j]],0,.418+j*.394,0,r,h,r)
 }
}
crossings.forEach(({x},i)=>landing(x,i%2?-1:1,i))
// Small botanical clusters follow the edges of the planted areas.
function flowersAt(parent,points){
 const patch=painted(parent)
 const petals=[milk,honey,tomato]
 for(const [x,y,z,r,p] of points){
  const plant=group(patch,x,y,z)
  plant.scale.setScalar(r)
  for(let j=0;j<7;j++){
   const a=j*2.4+p
   add(plant,bead,[pine,grass,sage][j%3],.124*Math.sin(a),.125,.126*Math.cos(a),.104,.363+.065*Math.sin(j*4),.12,.717,a,0)
  }
  for(let j=0;j<3;j++){
   const X=.137*Math.sin(j*2.1+p),Z=.135*Math.cos(j*2.1+p),h=.308+.08*Math.cos(j*2.3+p)
   strut(plant,field,[0,0,0],[X,h,Z],.016)
   const bloom=group(plant,X,h,Z)
   bloom.rotation.set(.84+.33*Math.sin(j*3),.32*j,-.22)
   for(let l=0;l<5;l++){
    const u=Q*l/5
    add(bloom,bead,petals[p],.068*Math.sin(u),.013,.068*Math.cos(u),.079,.061,.123,-.23,u,0)
   }
   ball(bloom,p===1?tomato:honey,0,.044,0,.089)
  }
 }
}
for(const isle of [lightIsland,farLight]){
 flowersAt(isle,[[.521,.035,1.623,.898,2],[-.674,.044,1.911,1.21,1],[1.822,.066,1.016,1.27,1],[-1.68,.011,.779,.971,0],[-1.054,.021,2.396,.809,0],[2.288,0,.07,1.109,2]])
}
flowersAt(course,[[3.008,1.428,-.412,.801,1],[2.479,1.445,-.433,.64,0],[4.699,1.399,-1.208,1.026,2],[4.897,1.397,-1.231,.747,0],[1.374,1.43,.076,.77,1],[-1.922,1.413,-.069,.682,2]])
flowersAt(millIsland,[[1.756,.027,1.087,1.164,0],[.751,.031,1.747,1.213,2],[-.257,.057,1.766,1.02,1]])
await yieldFrame()
bake()
await yieldFrame()

// Finishing pass: small contact shadows and miniature lens blur from actual scene depth.
const target=new T.WebGLRenderTarget(canvas.width,canvas.height,{depthTexture:new T.DepthTexture(canvas.width,canvas.height),samples:mobileGpu?2:4})
target.texture.colorSpace=T.LinearSRGBColorSpace
const post=new T.Scene(),sampleCam=new T.OrthographicCamera(-1,1,1,-1,0,1)
const uni={img:{value:target.texture},dep:{value:target.depthTexture},res:{value:new T.Vector2(canvas.width,canvas.height)},focal:{value:10},blur:{value:1}}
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
  vec2 dir=vec2(.6,.8);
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
  float ao=1.-min(.56,.047*occlusion)*(1.-smoothstep(25.,47.,z));
  color*=vec3(ao,.99*ao*ao*.22+.78*ao,ao*ao*.34+.66*ao);
  color=pow(max(vec3(.0),color),vec3(1.007,1.02,1.018));
  color=mix(vec3(dot(color,vec3(.21,.72,.07))),color,1.029);
  color*=1.-.073*dot(v-.5,v-.5);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
 }`})
post.add(new T.Mesh(new T.PlaneGeometry(2,2),matPost))
function resize(){
 const [w,h]=viewport()
 if(canvas.width===w&&canvas.height===h)return
 renderer.setSize(w,h,false)
 target.setSize(w,h);uni.res.value.set(w,h)
}
resize()
// Time, camera XYZ, gaze XYZ, horizontal composition, field of view, portrait field of view.
const stops=[
 [0, 3.1,9.1,11.3, -2.61,3.589,-3.364, .239,41.38,61],
 [1.85, 1.498,6.946,7.466, -2.668,4.342,-3.939,.217,42.47,69],
 [3.46, .289,3.515,8.516, 1.362,2.298,2.898,.022,39.4,71],
 [4.071, 2.611,3.754,8.988, 3.141,2.276,2.792,.009,39.8,70],
 [5.25, 5.131,5.736,9.12, 7.217,4.266,-3.382,.088,42,65],
 [6.38, 7.79,6.53,8.078, 8.248,4.826,-4.59,.135,37.8,57],
 [8.15, 10.475,5.18,7.521, 8.762,4.759,-4.49,.117,37.45,56],
 [9.117, 12.03,4.372,6.097, 11.417,4.72,-5.146,.097,42.6,64],
 [10.16,14.362,5.412,6.584,13.239,4.63,-5.316,.151,38.96,57],
 [11.53,15.706,5.656,6.588,14.122,4.65,-5.191,.147,39.48,57],
 [12.93,17.042,6.105,6.962,18.369,4.751,-4.64,.153,39,58],
 [14.35,19.089,5.509,7.671,18.939,4.821,-4.584,.141,37.04,56],
 [15.85,21.028,3.995,7.519, 22.029,2.561,1.167,.017,39,68],
 [16.94,23.155,8.984,10.694,27.201,4.231,-2.154,.082,43,79],
 [18.527,28.293,8.227,14.736,30.777,5.362,-4.081,.175,44.84,79],
 [20.07,30.291,7.367,14.159,30.845,5.427,-4.041,.174,44.92,78],
 [21.962,32.08,8.473,8.563,30.817,7.883,-5.34,.163,34.8,72],
 [22.956,33.005,8.713,8.464,31.065,7.973,-5.332,.157,35.35,72],
 [24.745,36.653,5.337,5.577,39.173,3.792,-2.429,.017,41,71],
 [25.74,40.571,3.238,1.633,41.484,2.774,-2.359,.002,36.5,66],
 [26.123,41.485,3.297,1.677,41.639,2.789,-2.354,-.008,36.9,66],
 [27.54,43.125,6.573,8.275,45.663,4.916,-4.158,-.137,42,78],
 [28.67,45.871,5.661,8.67,46.296,4.873,-4.105,-.191,37.382,77.64],
 [31.73,47.325,5.045,8.921,46.282,4.854,-4.091,-.189,37.148,77.434],
 [34.07,51.134,9.746,13.461,44.206,2.942,-2.149,-.17,47.28,76],
 [35.124,52.434,10.453,13.88,45.41,2.656,-1.39,-.169,47.78,76],
 [36.67,54.32,7.154,10.632,54.232,3.452,-1.721,.004,46,74],
 [38.11,57.81,5.236,9.873,61.623,4.253,-3.575,.133,44,89],
 [39.642,61.166,7.367,9.664,61.983,5.421,-3.439,.189,49.55,86],
 [41.35,63.034,7.381,9.815,61.98,5.446,-3.301,.182,49.5,86],
 [42.71,64.73,6.954,10.596,62.018,5.497,-4.261,.171,46.411,82],
 [44.087,65.19,7.042,10.196,62.041,5.391,-4.192,.172,46.745,82],
 [45.618,63.684,4.3,4.76,62.361,3.368,-2.787,.008,40.76,76],
 [46.038,64.124,4.268,4.89,62.869,3.307,-2.795,.002,41.27,79],
 [46.971,69.773,8.584,10.489,71.553,4.145,-4.082,-.032,46.672,74],
 [47.878,73.453,7.618,9.623,76.482,4.855,-4.868,-.155,41.8,76],
 [49.9,76.523,5.854,7.358,77.361,5.224,-5.413,-.162,40.781,73],
 [51.186,78.955,4.958,7.247,77.67,4.882,-4.897,-.148,41.6,74],
 [52.65,79.651,3.946,2.396,79.831,1.914,-2.743,-.017,40,75],
 [54.278,80.123,4.226,1.967,81.989,2.303,-5.031,.134,36.036,63],
 [55.49,81.645,4.698,4.136,82.329,2.325,-4.95,.164,35.7,68],
 [56.499,84.593,5.331,8.617,85.24,2.541,1.186,.017,42.74,74],
 [57.589,88.589,3.577,3.671,90.76,2.12,-1.449,.013,36.617,63],
 [57.909,89.11,3.633,3.828,90.83,2.199,-1.482,.02,36.99,64],
 [59.544,89.752,8.538,11.882,88.853,3.657,-2.728,.224,41.53,67],
 [60.815,90.342,8.337,12.141,88.975,3.481,-3.039,.235,41,64],
 [64,94.612,9.752,12.774,89.308,3.475,-2.85,.239,41.332,65]
]
// Downstream stops keep their relative timings and move as a single unit.
function extendRoute(keys){
 for(const row of keys){
  if(row[0]<=14.35)continue
  const downstream=row[0]>35.6
  row[0]+=downstream?15:10
  row[1]+=downstream?extension+testLength:extension
  if(row.length>2)row[4]+=downstream?extension+testLength:extension
 }
}
extendRoute(stops)
stops.splice(stops.findIndex(k=>k[0]>45.6),0,
 [46.569,72.258,7.068,11.125,74.124,4.572,-3.997,.087,41.564,79],
 [48.193,74.474,5.817,9.265,74.847,4.975,-3.799,.16,41.7,84],
 [49.724,75.985,5.324,9.126,74.828,4.939,-3.795,.163,41.9,84],
 [51.352,79.96,6.611,10.534,81.603,4.515,-4.16,.004,43,71])
stops.splice(stops.findIndex(k=>k[0]>14.35),0,
 [15.463,20.846,5.832,7.972,21.374,4.751,-4.532,.099,42.8,61],
 [16.633,22.143,6.036,7.472,23.781,4.827,-4.628,.143,38.34,57],
 [17.987,24.822,5.543,7.701,24.387,4.759,-4.615,.151,37.81,56],
 [18.761,26.264,5.097,7.232,26.51,4.664,-5.046,.11,41.43,63],
 [19.863,28.627,4.828,6.761,29.174,4.787,-5.133,.154,37.51,56],
 [21.239,30.606,5.42,6.79,29.721,4.804,-5.196,.148,37.67,57],
 [22.119,31.896,6.003,7.294,32.147,4.742,-4.688,.108,42.21,62],
 [23.357,33.32,5.991,7.426,34.362,4.754,-4.67,.151,38.02,57],
 [24.35,34.909,5.509,7.671,34.759,4.821,-4.584,.141,37.04,56])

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
// A symmetric shutter along the authored spline rounds the changes in
// acceleration at keys. Position, gaze, framing and FOV share one clock.
function cameraPath(t){
 const mid=spline(stops,t).map(x=>x*6)
 const width=.188+.112*step(24,26,t)*step(48,46,t)
 for(let offset of [-2,-1,1,2]){
  const sample=spline(stops,t+offset*width)
  const weight=Math.abs(offset)===1?4:1
  for(let j=1;j<mid.length;j++)mid[j]+=sample[j]*weight
 }
 return mid.map(x=>x/16)
}
const tugPath=[[0,-3.5],[1.51,-2.886],[3.6,1.826],[5.98,6.8],[9,11.2],[13.96,18.036],[15.73,22.134],[20,30.452],[24.3,36.29],[28.2,40.986],[30.72,41.79],[35.5,50.314],[38,55.236],[39.65,55.636],[42,56.941],[45.5,66.38],[49,74.14],[53.2,79.26],[55.78,83.45],[58,86.4],[61,88.324],[64,88.637]]
extendRoute(tugPath)
tugPath.splice(tugPath.findIndex(k=>k[0]>45.5),0,[47.45,72.24],[49.6,75.861])
tugPath.splice(6,0,[17.3,23.612],[20.59,29.122],[23.96,18.036+extension])
let previousPosition=-1,previousAspect=0
function harborLife(s,bx,progress){
 for(const lens of lanterns)lens.rotation.y=s*.876+.15
 if(previousPosition<0||progress>51)breeze(s)
 for(const {g,wings,x,y,z,yaw,phase} of gulls){
  const t=s*.579+phase,beat=s*3.462+phase*2
  const flap=.245+.354*Math.sin(beat)*step(-.9,.05,Math.sin(.71*s+phase))
  const f=t+yaw
  g.position.set(x+.876*Math.sin(f),y+.19*Math.sin(t*2)-.047*Math.sin(beat),z+1.339*Math.cos(f))
  g.rotation.set(.177,Math.atan2(1.339*Math.sin(f),.876*Math.cos(f)),.081*Math.cos(beat*.59),'YXZ')
  wings[0].rotation.x=flap;wings[1].rotation.x=-flap
 }
 for(const {stick,clip} of sticks){
  const travel=clip.on?1:0
  stick.rotation.z+=.124*(travel*.187*Math.sin(2.91*s+.45*Math.sin(5*s))-stick.rotation.z)
  stick.rotation.x+=.124*(travel*.106*Math.cos(1.78*s)-stick.rotation.x)
 }
 parcel.position.y=.573+.019*Math.sin(s*2.34)
 // Let the top bar close smartly. Its grip is also the wrist target.
 const opening=step(.175,.828,.5+.5*Math.sin(s*2.29))
 clap.rotation.z=.431*opening
 wrist.set(.527,.046,0).applyQuaternion(clap.quaternion)
 wrist.add(clap.position).add(slate.position).sub(forearm.position)
 forearm.scale.y=wrist.length()
 forearm.quaternion.setFromUnitVectors(upArm,wrist.normalize())
 const nearShore=1-step(2.2,5.6,Math.min(Math.abs(bx+1.05),Math.abs(bx-dockX(90.95))))
 const greeting=nearShore*step(.04,.37,.5+.5*Math.cos(1.15*s))
 wave.rotation.z=-1.19+(1.05+.267*Math.sin(6.3*s))*greeting
 for(const {head,eyes,phase,job} of faces){
  const blink=(s+phase)%(3.95+.284*Math.cos(phase))
  eyes.scale.y=1-.892*(1-step(.012,.089,Math.abs(blink-.864)))
  head.rotation.y=.169*Math.sin(s*1.284+phase)+(job==='captain'?-.252-.157*nearShore:job==='fishing'?.311:0)
  if(job==='golf')head.rotation.y=-.496+.462*step(61.3,64.3,progress)+.081*Math.cos(2*s)
  head.rotation.x=(job==='fishing'?.191:job==='golf'?.244:.029)+.054*Math.sin(1.941*s+phase)
 }
 for(const {rod,line,float,ring} of docks){
  const nibble=Math.pow(.5+.5*Math.cos(1.715*s),9)
  const a=.026*Math.sin(1.134*s)+.064*nibble
  rod.rotation.x=a
  // Keep the thread fastened to the tip as the float tugs on the line.
  const z=.224+.552*Math.sin(a)+1.55*Math.cos(a)
  line.position.set(.294,.65+.552*Math.cos(a)-1.55*Math.sin(a),z)
  float.position.set(.294,waterY-1.439+.024*Math.sin(3.862*s)-.094*nibble,z)
  line.scale.y=line.position.y-float.position.y-.154
  ring.position.set(.294,waterY-1.414,z)
  ring.scale.setScalar(.685+.544*nibble+.118*Math.sin(s*3.862))
 }
}
function act(progress,s){
 const original=progress-clamp(progress-45.6,0,5)
 const t=original-clamp(original-14.35,0,10)
 for(const c of clouds){
  const f=s*.123/c.s+c.phase
  c.mesh.position.set(c.x+1.83*Math.sin(f),c.y+.168*Math.sin(f*2.6),c.z+.32*Math.cos(f))
  c.mesh.rotation.y=.25*Math.sin(c.x)+.163*Math.sin(f*1.48)
  c.mesh.rotation.z=.036*Math.sin(f*2.28)
 }
 const bx=spline(tugPath,progress)[1]
 harborLife(s,bx,original)
 runTest(s,progress)
 // Drive the hinges from distance, so reversing and timeline scrubbing
 // give exactly the same clearance as travelling downstream.
 for(const {x,leaf,signal} of crossings){
  const closing=x>dockX(85)&&bx>x?3.036:4.35
  const opened=step(closing,1.98,Math.abs(x-bx))
  leaf.rotation.z=-1.416*opened
  signal.color.setHex(opened>.932?0x52eeba:0xff6531)
 }
 let dy=Math.atan(slope(bx))
 boat.position.set(bx,waterY+.058+.034*Math.cos(2.971*s),river(bx))
 boat.rotation.set(.043*Math.sin(s*2),-dy,.031*Math.cos(s*2.506),'YXZ')
 const flow=waterM.uniforms,elapsed=s-lastWakeTime
 heading.set(Math.cos(dy),Math.sin(dy))
 if(lastWakeTime>=0&&elapsed>0){
  const speed=clamp(Math.abs(bx-flow.boat.value.x)/(2.18*elapsed))
  flow.thrust.value+= (speed-flow.thrust.value)*(1-Math.exp(-5*elapsed))
 }
 lastWakeTime=s
 flow.boat.value.copy(boat.position);flow.t.value=s
 for(const [i,mist] of spray.entries()){
  mist.visible=i?t>=52:t<9
  if(!mist.visible)continue
  for(let j=0;j<mist.count;j++){
   const f=(j*.618+s*(1.398+.409*Math.sin(j*2.31)))%1
   const x=1.772+.979*Math.sin(j*75.016)+.068*Math.cos(j*2.)*f
   const z=river(x)-half+.166+f*(.168+.274*((j%5)/4))
   const size=(j%3?.048:.134)*Math.sin(f*P)
   const h=(j%3?.181+.148*Math.sin(j*12.33):.065)*4*f*(1-f)
   mist.setMatrixAt(j,matrix.makeScale(size*1.406,size*1.196,size).setPosition(x,waterY+.008+h,z))
  }
  mist.instanceMatrix.needsUpdate=true
 }
 buoys.forEach((b,i)=>{b.position.y=waterY+.046*Math.sin(i+s*2.4);b.rotation.z=.139*Math.cos(s*1.9+i)})
 foam.forEach((p,i)=>{
  let u=(i*.133+s*.69)%1,sz=(1-u)*(.139+.084*Math.sin(i))*(.481+.519*flow.thrust.value)
  p.position.set(.816-2.74*u,-.037+Math.sin(i+s*5)*.026,(i%2?1:-1)*(.573+.6*u+.075*Math.sin(i*62.3)))
  p.scale.set(sz*1.67,sz*.654,sz)
 })
 puffs.forEach((p,i)=>{
  let u=(i*.25+s*.544)%1
  p.position.set(-.672-1.035*u*u,1.761+1.345*u,.094*Math.sin(u*6.5))
  const puff=1-step(4.3,5.8,t)+.8*step(14.872,15.57,t)*(1-step(16.69,17.58,t))+.91*step(32.53,34.29,t)*(1-step(45.419,46.537,progress))+.91*step(56.384,57.814,t);p.visible=puff>.001;p.scale.setScalar(puff*(Math.sin(Math.pow(u,1.44)*P)*.38+.081*(1-u)))
 })
 parcels.forEach(({g,y},i)=>{g.position.y=y+.159*Math.sin(s*2+i);g.rotation.z=.074*Math.cos(2*s+i)})
 spool.rotation.z=-1.35*s;filmMap.offset.x=-.147*s
 wheels.forEach((g,i)=>g.rotation.z=-(i?.93:1.29)*s)
 flags.position.x=1.035+.078*Math.sin(s*5)
 if(previousPosition!==progress&&(previousPosition<0||t<=25.9&&t>=13.3||Math.abs(progress-previousPosition)>1)){
  bars.forEach(({len,x},j)=>{
   const rise=step(15.514+j*.04,16.759+j*.04,t)
   const h=len*(.079+.921*rise)
   posts.setMatrixAt(j,matrix.makeScale(1,h,1).setPosition(x,1.706+h*.5,.873))
  })
  posts.instanceMatrix.needsUpdate=true
 }
 for(const {hand,value} of dials){
  const f=step(16.052,18.397,t)
  hand.rotation.z=H-P*value*f/100
 }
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
 album.position.y=-9.171*step(50.96,53.13,t)
 album.visible=t<53.13
 const bloom=step(52.559,53.651,t)
 flowerBox.visible=bloom>.005
 flowerBox.scale.y=Math.max(.001,bloom)
 const jolt=clamp((t-50.19)/3.965),along=1-Math.pow(1-jolt,1.266)
 const pt=putt.getPointAt(along),fall=step(54.17,54.527,t)
 puttBall.position.copy(pt);puttBall.position.y+=.194-.452*fall
 puttShadow.position.copy(pt);puttShadow.position.y=1.569
 puttShadow.visible=fall<.5;puttBall.visible=fall<.58
 const cobalt=step(15.927,17.916,t)*step(25.07,22.514,t)
 scene.background.set(0xffecd2).lerp(nightBlue,cobalt);scene.fog.color.copy(scene.background)
 ground.color.set(0xf7d6bb).lerp(nightBlue,cobalt)

 const [_,x,y,z,u,v,k,shift,f,fp]=cameraPath(progress)
 // Follow the wheelhouse through each crossing, leaving room for the
 // bottom navigation. Ease back to the project sightline before its caption.
 const crossing=step(2.42,3.82,progress)*step(5.94,4.69,progress)
  +step(24.21,25.71,progress)*step(27.64,26.18,progress)
  +step(49.74,51.34,progress)*step(53.72,52.17,progress)
  +step(70.19,71.37,progress)*step(72.52,71.649,progress)
 const framing=crossing*(portrait?.56:.74)
 const gaze=V(u,v,k).lerp(V(bx,2.38,boat.position.z),framing)
 cam.position.set(x,y,z);cam.lookAt(gaze)
 followSun(u)
 const ww=canvas.width,hh=canvas.height,aspect=ww/hh
 cam.fov=portrait?2*Math.atan(Math.tan(fp*P/360)*Math.max(.97,.494/aspect))*180/P:2*Math.atan(Math.tan(f*P/360)*Math.max(1,Math.min(1.659,1.757/aspect)))*180/P
 const insert=step(2.535,3.47,progress)*step(5.27,4.271,progress)+step(33.53,35.5,progress)*step(37.15,36.19,progress)
 const offset=portrait?-.112-.022*(1-step(2.5,4.07,t))+.084*(insert+step(59.93,60.746,progress)*step(62.28,61.16,progress)+step(71.575,72.53,progress)*step(73.906,73.09,progress)):0
 cam.setViewOffset(ww,hh,portrait?0:-shift*ww,offset===0?0:-offset*hh,ww,hh)
 if(previousPosition!==progress||previousAspect!==aspect){
  cull();previousPosition=progress;previousAspect=aspect
 }
 uni.focal.value=cam.position.distanceTo(gaze)
 uni.blur.value=portrait?.76:.94
 renderer.setRenderTarget(target);renderer.render(scene,cam);renderer.setRenderTarget(null);renderer.render(post,sampleCam)
}


// Only the cabinets near the lens decode video. Pausing the camera leaves the
// selected game running. The two Ad Studio surfaces share one video clock.
// The lens crosses the midpoint between two games at each handoff.
// Reserve playback for the selected screen. Its neighbor already has a
// decoded frame, and both halves of the ad still use the very same video.
const ranges=[
 [3.05,9.04,1.46], [9.04,12.2,1.09], [12.2,15.37,2.26],
 [34.99,46.24,.134],
 [15.37,18.69,.1], [18.69,22.015,.1], [22.015,26.91,.1]
]
// Warm the next two files in route order, one request at a time. Only
// attach decoders near a cabinet, and keep the full movies in the viewer.
const network=navigator.connection
const lean=network?.saveData||/2g/.test(network?.effectiveType)
function preview(c){
 if(!c.source)c.source=fetch(c.movie).then(response=>{
  if(!response.ok)throw Error('Preview unavailable')
  return response.blob()
 }).then(blob=>URL.createObjectURL(blob)).catch(()=>c.movie)
 return c.source
}
async function prepareClip(c,at){
 c.starting=true
 const v=c.v,url=await preview(c)
 if(!c.starting)return
 v.addEventListener('loadedmetadata',()=>{v.currentTime=at},{once:true})
 v.addEventListener('seeked',()=>{c.ready=true},{once:true})
 v.src=url;v.load()
}
let fetching=false,lastWarm=performance.now()
function warm(t,now){
 if(lean||fetching||now-lastWarm<850)return
 const pending=clips.filter(c=>!c.source&&ranges[c.id][0]>t).sort((a,b)=>ranges[a.id][0]-ranges[b.id][0])
 if(!pending.length||ranges[pending[0].id][0]-t>10.5)return
 lastWarm=now;fetching=true
 preview(pending[0]).finally(()=>{fetching=false})
}
function syncMedia(t,active=true){
 const now=performance.now()
 if(active)warm(t,now)
 for(const c of clips){
  const [a,b,at]=ranges[c.id],v=c.v
  const on=active&&t>=a&&t<b
  if(active&&!c.starting&&t>a-(lean?1.3:3.15)&&t<b+1.35)prepareClip(c,at)
  if(on&&!c.on&&c.ready){
   c.on=true
   v.play().catch(()=>{c.blocked=true})
  }else if(!on&&c.on){v.pause();c.on=false;c.blocked=false}
  // On phones keep the compressed bytes for a return trip, but free old
  // hardware decoder slots once a screen has passed well out of view.
  if(mobileGpu&&active&&c.ready&&(t>b+4.5||t<a-5.8)){
   c.ready=false;c.starting=false;c.blend=0
   c.uniforms.frame.value=c.img;c.uniforms.live.value=0
   v.removeAttribute('src');v.load()
   c.tex.dispose()
  }
  // Never exchange maps or shader programs while the camera is moving.
  // Retain the last decoded frame across pauses, scrubs and loop boundaries.
  if(!c.blend&&c.ready&&v.readyState>=2&&!v.seeking&&(on||active&&t>a-.75&&t<b+.65)){
   c.uniforms.frame.value=c.tex;c.blend=now
  }
  if(c.blend&&c.uniforms.live.value<1)c.uniforms.live.value=step(0,135,now-c.blend)
 }
 return active&&clips.some(c=>c.on&&!c.blocked)
}
// Compile object and instance variants before revealing the canvas. This
// keeps first encounters with a game or the gauges off the playback path.
await yieldFrame()
renderer.setRenderTarget(target)
await renderer.compileAsync(scene,cam)
renderer.setRenderTarget(null)
await renderer.compileAsync(post,sampleCam)
await yieldFrame()
return {draw:act,resize,syncMedia}
}
