'use strict'
;(()=>{
 const $=s=>document.querySelector(s)
 const root=document.documentElement,body=document.body,canvas=$('#film')
 const range=$('#rail'),play=$('#tour'),next=$('#advance'),topbar=$('#mast'),menu=$('#menu')
 const viewer=$('#drawer'),contents=$('#contents'),panel=$('.panel'),back=$('#back')
 const rm=matchMedia('(prefers-reduced-motion: reduce)'),narrow=matchMedia('(max-aspect-ratio:97/100)')
 const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
 const fade=(a,b,x)=>{let f=clamp((x-a)/(b-a));return f*f*(3-2*f)}
 const end=64, chapters=[...document.querySelectorAll('main section')].map((el,i)=>({
  el,i,id:el.id,t:+el.dataset.time,label:el.dataset.label,first:+(el.dataset.start??-2),last:+(el.dataset.end??68),
  right:el.classList.contains('right'),project:el.dataset.project
 }))
 const nav=[...document.querySelectorAll('#nav a[href^="#"]')]
 const navId=['home','games','games','games','decoder','decoder','studio','studio','agents','agents','story','story','contact']
 // The scroll ruler gives each project reading room without long empty drags.
 // Travel between those marks follows the same curve as the automatic tour.
 const ruler=[[0,0],[2.6,.59],[5.3,.9],[8.75,1.76],[9.25,1.92],[12.05,2.73],[12.34,2.86],[15,3.65],[16.99,3.98],[20.7,4.88],[23.47,5.5],[27.02,6],[32.9,7.08],[35.64,7.57],[37.81,7.91],[41.66,8.66],[45.65,9.45],[47.2,9.76],[51.82,10.65],[53.05,10.89],[56.07,11.51],[58.1,11.91],[64,13]]
 function map(x,k){
  let n=1
  while(n<ruler.length-1&&x>ruler[n][k])n++
  const a=ruler[n-1],b=ruler[n]
  return a[1-k]+clamp((x-a[k])/(b[k]-a[k]))*(b[1-k]-a[1-k])
 }
 const byId=id=>chapters.find(c=>c.id===id)
 const closest=t=>chapters.reduce((a,b)=>Math.abs(a.t-t)<=Math.abs(b.t-t)?a:b)
 const reduced=()=>rm.matches||locked
 function current(t){
  const found=chapters.find(c=>t>=c.first&&t<=c.last)
  return found||closest(t)
 }
 let scene,locked=rm.matches,playing=false,seek=null,active=-1,stillIndex=-1
 let total=1,clock=0,dirty=true,frameId,last=0,lastRender=0,lastPaint=-100,autoY=-1
 let destination=(byId(location.hash.slice(1))||chapters[0]).t,position=destination
 let speed=1,gpuSamples=[],lastQuality=0,mediaOn=false
 let settle=0
 const fallback=$('#still'),fallbackImg=$('#still img')
 function renderStill(i){
  if(stillIndex===i)return
  stillIndex=i
  fallback.querySelector('source').srcset='assets/p'+i+'.webp'
  fallbackImg.src='assets/d'+i+'.webp'
 }
 function drawText(t){
  const c=current(t),index=c.i
  const opacity=reduced()?1:Math.min(fade(c.first,c.first+.475,t),fade(c.last,c.last-.475,t))
  const tone=reduced()?+(index===4||index===5):fade(15.927,17.916,t)*fade(25.07,22.514,t)
  if(active!==index){
   active=index
   for(const a of nav)if(a.hash.slice(1)===navId[index])a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
   body.dataset.shot=c.id;body.dataset.side=c.right?'right':'left'
   for(const item of chapters){
    item.el.setAttribute('aria-hidden',item.i!==index?'true':'false')
    if(item.i!==index)item.el.inert=true
   }
   range.setAttribute('aria-valuetext',c.label)
   next.querySelector('span').textContent=index===12?'Back to top':index===0?'Scroll to explore':'Next'
   next.querySelector('svg').style.transform=index===12?'rotate(-90deg)':''
  }
  if(!scene||reduced())renderStill(index)
  c.el.inert=opacity<.35
  c.el.style.opacity=opacity
  body.style.setProperty('--visible',opacity)
  body.style.setProperty('--tone',fade(.141,.8,tone))
  if(c.project&&opacity>.52){canvas.dataset.hit=c.project}
  else delete canvas.dataset.hit
  range.value=t;range.style.setProperty('--pct',t/end*100+'%')
 }
 function schedule(){if(!frameId&&!document.hidden&&!viewer.open)frameId=requestAnimationFrame(tick)}
 function invalidate(){dirty=true;schedule()}
 function reflectScroll(){
  autoY=Math.round(total*map(position,0)/13)
  if(Math.abs(scrollY-autoY)>.51)window.scrollTo(0,autoY)
 }
 function measure(){
  const unit=narrow.matches?clamp(innerHeight*.56,364,600):clamp(innerHeight*.7,435,824)
  root.style.setProperty('--distance',Math.round(13*unit)+'px')
  total=Math.max(1,root.scrollHeight-innerHeight)
  scene?.resize()
  reflectScroll()
  invalidate()
 }
 function setPlay(v){
  clearTimeout(settle)
  playing=v&&!reduced()
  if(playing){seek=null;last=performance.now();if(position>end-.04)position=destination=0}
  play.title=playing?'Pause camera tour':'Play camera tour'
  play.setAttribute('aria-label',play.title)
  play.querySelector('use').setAttribute('href',playing?'#pause':'#play')
  invalidate()
 }
 function jump(c,animate=false){
  if(!c)return
  setPlay(false);closeMenu()
  destination=c.t
  if(animate&&!reduced()&&Math.abs(position-c.t)<8){
   seek={from:position,to:c.t,start:performance.now(),ms:clamp(Math.abs(position-c.t)*295,515,1780)}
  }else{
   seek=null;position=c.t;reflectScroll();drawText(position)
  }
  invalidate()
 }
 function chapter(c,animate){
  if(!c)return
  if(location.hash!=='#'+c.id)history.pushState(null,'','#'+c.id)
  jump(c,animate)
 }
 function advance(direction){
  const here=seek?destination:position
  const visible=chapters.findIndex(c=>here>=c.first&&here<c.last)
  let c=visible>=0?chapters[visible+direction]:direction>0?chapters.find(a=>a.t>here+.95):chapters.slice().reverse().find(a=>a.t<here-.95)
  if(!c)c=chapters[0]
  if(current(here).i===12&&direction>0)c=chapters[0]
  chapter(c,true)
 }
 function haltMotion(){
  clearTimeout(settle)
  if(playing||seek){setPlay(false);seek=null;destination=position}
 }
 function tick(now){
  frameId=0
  if(viewer.open||document.hidden)return
  const dt=Math.min(.082,(now-(last||now))/1000)
  last=now
  if(playing){
   position=destination=Math.min(end,position+dt)
   if(position>=end)setPlay(false)
   reflectScroll()
  }else if(seek){
   position=seek.from+(seek.to-seek.from)*fade(0,1,(now-seek.start)/seek.ms)
   reflectScroll()
   if(now>=seek.start+seek.ms)seek=null
  }else{
   const delta=destination-position
   position+=reduced()||Math.abs(delta)<.002?delta:Math.sign(delta)*Math.min(Math.abs(delta)*(1-Math.exp(-dt*13)),dt*10)
  }
  const moving=playing||!!seek||Math.abs(position-destination)>.001
  if(lastPaint!==position||dirty){drawText(position);lastPaint=position}
  if(scene&&!reduced()){
   if(dirty||moving||now-lastRender>=32){
    if(moving&&lastRender&&now-lastRender<110){
     gpuSamples.push(now-lastRender)
     if(gpuSamples.length>=34&&now-lastQuality>1400){
      const avg=gpuSamples.reduce((a,b)=>a+b)/gpuSamples.length
      const target=avg>37?.7:avg>25?.85:avg<19?1:speed
      if(target!==speed){scene.setQuality(target);speed=target}
      lastQuality=now;gpuSamples=[]
     }
    }
    scene.syncMedia(position)
    mediaOn=true
    clock+=Math.min((now-lastRender)/1000,.065)
    lastRender=now
    scene.draw(position,clock)
    if(!body.classList.contains('live'))body.classList.add('live')
   }
  }
  dirty=false
  if(moving||(scene&&!reduced()))schedule()
 }
 function suspend(){
  if(mediaOn)scene?.syncMedia(position,false)
  mediaOn=false;last=0
  if(frameId)cancelAnimationFrame(frameId)
  frameId=0
 }
 function fallbackMode(){
  clearTimeout(settle);suspend();locked=true;playing=false;seek=null
  body.classList.remove('live');play.hidden=true
  drawText(position)
 }
 function script(src){return new Promise((resolve,reject)=>{
  const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=reject;document.head.append(s)
 })}
 async function start(){
  if(rm.matches||!window.WebGL2RenderingContext||location.protocol==='file:'){fallbackMode();return}
  try{
   if(!scene){
    await Promise.all([script('assets/three.js'),script('scene.js'),document.fonts.load('800 32px Strong')])
    scene=await createHarbor(THREE)
   }
   locked=false;play.hidden=false;last=0;clock=position;invalidate()
  }catch(e){console.warn('Using still views of the harbor.',e);fallbackMode()}
 }
 function closeMenu(){topbar.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menu'}
 menu.onclick=()=>{
  const expanded=topbar.classList.toggle('open')
  menu.setAttribute('aria-expanded',String(expanded));menu.textContent=expanded?'Close':'Menu'
 }
 document.addEventListener('pointerdown',e=>{if(!topbar.contains(e.target))closeMenu()})
 document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault();chapter(byId(link.hash.slice(1)),true)
 }))
 window.addEventListener('popstate',()=>{if(viewer.open)viewer.close();jump(byId(location.hash.slice(1))||chapters[0])})
 window.addEventListener('scroll',()=>{
  if(viewer.open||Math.abs(scrollY-autoY)<1.2)return
  const old=destination
  autoY=-1;haltMotion();destination=map(scrollY/total*13,1);invalidate()
  // After a wheel or touch gesture, ease out of uncaptioned parts of the route.
  // Leave deliberate timeline scrubs and the readable part of each scene alone.
  if(!reduced()&&!chapters.some(c=>destination>=c.first+.38&&destination<=c.last-.38)){
   const stop=destination>old
    ?chapters.find(c=>c.first+.38>destination)?.first+.49
    :chapters.slice().reverse().find(c=>c.last-.38<destination)?.last-.49
   if(Number.isFinite(stop))settle=setTimeout(()=>{
    if(viewer.open||playing||reduced())return
    const delta=Math.abs(stop-position)
    seek={from:position,to:stop,start:performance.now(),ms:clamp(delta*272,290,1140)}
    destination=stop;invalidate()
   },265)
  }
 },{passive:true})
 for(let name of ['wheel','touchstart'])window.addEventListener(name,e=>{if(!viewer.open&&!e.target.closest('button,input,a'))haltMotion()},{passive:true})
 let width=innerWidth,height=innerHeight
 window.addEventListener('resize',()=>{
  if(width!==innerWidth||Math.abs(height-innerHeight)>140){width=innerWidth;height=innerHeight;measure()}
  else {total=Math.max(1,root.scrollHeight-innerHeight);scene?.resize();invalidate()}
 })
 window.addEventListener('keydown',e=>{
  if(viewer.open||e.ctrlKey||e.metaKey||e.altKey)return
  if(e.key==='Escape'){closeMenu();return}
  if(e.target.matches('input'))return
  if(['ArrowDown','ArrowRight','PageDown','ArrowUp','ArrowLeft','PageUp'].includes(e.key)){
   e.preventDefault();advance(['ArrowDown','ArrowRight','PageDown'].includes(e.key)?1:-1)
  }
  if(e.key==='Home'||e.key==='End'){e.preventDefault();chapter(e.key==='Home'?chapters[0]:chapters.at(-1))}
  if(e.code==='Space'&&!e.target.closest('a,button')&&!reduced()){e.preventDefault();setPlay(!playing)}
 })
 play.onclick=()=>setPlay(!playing)
 next.onclick=()=>advance(1)
 range.oninput=()=>{haltMotion();destination=position=+range.value;reflectScroll();invalidate()}
 document.addEventListener('visibilitychange',()=>document.hidden?suspend():invalidate())
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallbackMode()})
 canvas.addEventListener('webglcontextrestored',start)
 rm.addEventListener('change',start)
 history.scrollRestoration='manual'
 root.classList.add('js')
 measure()
 drawText(position)
 start()


 // Project index, close-up footage, and links. No project movies are requested
 // until the camera reaches their dock or the visitor opens a specific project.
 let filter='All',term='',returnToIndex=false,indexScroll=0,wasPlaying=false
 const el=(tag,content,cls)=>{
  const n=document.createElement(tag)
  if(content)n.textContent=content
  if(cls)n.className=cls
  return n
 }
 function button(text,on){const n=el('button',text);n.type='button';n.onclick=on;return n}
 function link(text,url){
  const a=el('a',text+' ↗');a.href=url;a.target='_blank';a.rel='noopener';return a
 }
 function clearMedia(){
  for(const v of contents.querySelectorAll('video')){v.pause();v.removeAttribute('src');v.load()}
 }
 function showViewer(){
  closeMenu()
  if(!viewer.open){
   wasPlaying=playing;haltMotion();suspend();viewer.showModal()
  }
  clearMedia()
  contents.replaceChildren()
  panel.scrollTop=0
  $('#dismiss').focus({preventScroll:true})
 }
 function detail(id,fromList=false){
  const item=projects.find(v=>v.id===id)
  if(!item)return
  if(fromList)indexScroll=panel.scrollTop
  returnToIndex=fromList
  showViewer()
  back.disabled=false
  back.textContent=fromList?'← Back to results':'← All work'
  const wrap=el('div',null,'project')
  const article=el('article'),figure=el('figure'),title=el('h2',item.title)
  title.id='work-title'
  article.append(el('p',[item.status,item.year,item.platform].filter(Boolean).join('   /   '),'kicker'),title,el('p',item.desc))
  const links=el('div',null,'detail-links')
  if(item.url)links.append(link('Full project',item.url))
  for(const [label,url] of item.links)if(/^https?:\/\//.test(url))links.append(link(label,url))
  if(links.children.length)article.append(links)
  if(item.steps?.length){
   article.append(el('h3',item.type==='Game'?'How it plays':'How it works'))
   if(item.id==='pressureglass-taskkeel')article.lastElementChild.textContent='How I worked with agents'
   for(const [label,body] of item.steps){
    const line=el('p');line.append(el('b',label+' '),document.createTextNode(body))
    article.append(line)
   }
  }
  if(item.facts?.length){
   const ul=el('ul');for(const fact of item.facts)ul.append(el('li',fact))
   article.append(el('h3','Details'),ul)
  }
  if(item.tech?.length)article.append(el('h3','Built with'),el('p',item.tech.join(' · ')))
  const sources=[]
  if(item.id==='ad-studio')sources.push(['Handover','assets/handover.mp4'])
  if(item.demo)sources.push(['Demo','../art/'+item.demo])
  if(item.video)sources.push([item.type==='Game'?'Gameplay':'Recording','../art/'+item.video])
  for(const [i,f] of item.stills.entries())sources.push([item.id==='pressureglass-taskkeel'?['The game','Agent roles','Taskkeel check'][i]:'Image '+(i+1),'../art/'+f])
  const screen=el('div',null,'media'),gallery=el('div',null,'gallery')
  function select(i){
   const [label,url]=sources[i]
   clearMedia();screen.replaceChildren()
   if(url.endsWith('.mp4')){
    const movie=el('video');movie.controls=true;movie.muted=true;movie.loop=true;movie.playsInline=true
    movie.setAttribute('aria-label',item.title+' '+label)
    movie.poster='../art/'+item.stills[0];movie.src=url
    movie.onerror=()=>{if(movie.hasAttribute('src'))select(sources.length-1)}
    screen.append(movie);if(!rm.matches)movie.play().catch(()=>{})
   }else{
    const img=el('img');img.alt=item.title+', '+label;img.src=url;screen.append(img)
   }
   ;[...gallery.children].forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===i)))
  }
  figure.append(screen)
  if(sources.length>1){
   sources.forEach(([name],i)=>gallery.append(button(name,()=>select(i))))
   figure.append(gallery)
  }
  wrap.append(figure,article);contents.append(wrap)
  select(id==='pressureglass-taskkeel'&&active===9?2:0)
 }
 function library(category='All',returning=false){
  showViewer();filter=category
  if(!returning){term='';indexScroll=0}
  back.textContent='Project index';back.disabled=true
  const title=el('h2','All work');title.id='work-title'
  const controls=el('div',null,'filters'),filters=el('div'),search=el('input'),results=el('div',null,'listing')
  search.type='search';search.value=term;search.placeholder='Find a project';search.setAttribute('aria-label','Find a project')
  controls.append(filters,search)
  contents.append(title,controls,results)
  function display(){
   results.replaceChildren()
   const items=projects.filter(v=>(filter==='All'||v.type===filter)
    &&[v.title,v.type,v.desc,v.platform,...v.tech].join(' ').toLowerCase().includes(term.trim().toLowerCase()))
   ;[...filters.children].forEach(b=>b.setAttribute('aria-pressed',String(filter===b.dataset.type)))
   if(!items.length)results.append(el('p','No matches. Try another title or category.'))
   for(const item of items){
    const btn=button('',()=>detail(item.id,true)),image=el('img')
    image.loading='lazy';image.alt='';image.src='../art/'+item.stills[0]
    btn.append(image,el('b',item.title),el('small',[item.type,item.status,item.year].filter(Boolean).join('  /  ')))
    results.append(btn)
   }
  }
  for(const [id,label] of [['All','All'],['Game','Games'],['Tool','Tools'],['Experiment','Experiments']]){
   const btn=button(label,()=>{filter=id;display()});btn.dataset.type=id;filters.append(btn)
  }
  search.oninput=()=>{term=search.value;display()}
  display();panel.scrollTop=indexScroll
 }
 $('#archive').onclick=()=>library()
 for(const b of document.querySelectorAll('[data-list]'))b.onclick=()=>library(b.dataset.list)
 for(const b of document.querySelectorAll('[data-open]'))b.onclick=()=>detail(b.dataset.open)
 let pressed
 canvas.addEventListener('pointerdown',e=>{pressed=[e.clientX,e.clientY]})
 canvas.onclick=e=>{
  if(!canvas.dataset.hit||!pressed||Math.hypot(e.clientX-pressed[0],e.clientY-pressed[1])>8)return
  const x=e.clientX/innerWidth,y=e.clientY/innerHeight
  if(narrow.matches?y<.66:current(position).right?x<.63:x>.38)detail(canvas.dataset.hit)
 }
 back.onclick=()=>library(returnToIndex?filter:'All',returnToIndex)
 $('#dismiss').onclick=()=>viewer.close()
 viewer.addEventListener('click',e=>{if(e.target===viewer)viewer.close()})
 viewer.addEventListener('close',()=>{
  clearMedia();contents.replaceChildren()
  if(wasPlaying)setPlay(true)
  invalidate()
 })
})()
