'use strict'
;(()=>{
 const $=s=>document.querySelector(s)
 const root=document.documentElement,body=document.body,canvas=$('#film')
 const range=$('#rail'),play=$('#tour'),next=$('#advance'),topbar=$('#mast'),menu=$('#menu')
 const viewer=$('#drawer'),contents=$('#contents'),panel=$('.panel'),back=$('#back')
 const rm=matchMedia('(prefers-reduced-motion: reduce)'),narrow=matchMedia('(max-aspect-ratio:97/100)')
 const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
 const fade=(a,b,x)=>{let f=clamp((x-a)/(b-a));return f*f*(3-2*f)}
 const captionRamp=.475,end=+range.max, chapters=[...document.querySelectorAll('main section')].map((el,i)=>({
  el,i,id:el.id,t:+el.dataset.time,label:el.dataset.label,first:+(el.dataset.start??-2),last:+(el.dataset.end??78),
  right:el.classList.contains('right'),project:el.dataset.project
 }))
 const nav=[...document.querySelectorAll('#nav a[href^="#"]')]
 const navId=['home','games','games','games','games','games','games','decoder','decoder','studio','studio','sweet60','agents','agents','story','story','contact']
 // Pairs of camera time (seconds) and native scroll distance (chapter units).
 const ruler=[[0,0],[2.6,.46],[5.3,1.025],[8.75,1.76],[9.25,1.92],[12.05,2.73],[12.34,2.86],[15,3.65],[18.6,4.65],[21.98,5.65],[25,6.65],[26.99,6.98],[30.7,7.88],[33.47,8.43],[37.02,9.156],[42.9,10.08],[45.64,10.57],[46.72,10.8],[50.95,11.62],[52.81,11.96],[56.66,12.71],[60.28,13.409],[62.42,13.882],[66.82,14.7],[68.05,14.94],[71.07,15.52],[73.69,16.14],[79,17.05]]
 // Match slopes at the ruler marks for continuous motion at a steady scroll speed.
 const unitCount=ruler.at(-1)[1]
 const slopes=ruler.slice(1).map(([t,y],i)=>(t-ruler[i][0])/(y-ruler[i][1]))
 const tangents=ruler.map((_,i)=>{
  const a=slopes[i-1],b=slopes[i]
  return i===0?b:i===slopes.length?a:2*a*b/(a+b)
 })
 function timeAt(distance){
  let n=1
  while(n<ruler.length-1&&distance>ruler[n][1])n++
  const [a,y]=ruler[n-1],[b,z]=ruler[n],u=clamp((distance-y)/(z-y))
  return a+(b-a)*u*u*(3-2*u)+(z-y)*u*(1-u)*(tangents[n-1]*(1-u)-tangents[n]*u)
 }
 function scrollAt(t){
  // Only needed when control passes between the timeline and native input.
  let lo=0,hi=unitCount
  for(let i=0;i<18;i++){
   const mid=(lo+hi)/2
   if(timeAt(mid)<t)lo=mid
   else hi=mid
  }
  return Math.round(total*(lo+hi)/(2*unitCount))
 }
 const byId=id=>chapters.find(c=>c.id===id)
 const closest=t=>chapters.reduce((a,b)=>Math.abs(a.t-t)<=Math.abs(b.t-t)?a:b)
 const reduced=()=>rm.matches||locked
 function current(t){
  const found=chapters.find(c=>t>=c.first&&t<=c.last)
  return found||closest(t)
 }
 let scene,locked=rm.matches,playing=false,seek=null,active=-1,stillIndex=-1
 let total=1,clock=0,dirty=true,frameId,last=0,lastRender=0,lastPaint=-100,nativeY=0
 let destination=(byId(location.hash.slice(1))||chapters[0]).t,position=destination
 let mediaOn=false,fadeValue=-1,toneValue=-1,dragging=false
 let settle=0,renderNext=0
 let aimY=0,touchOrigin=0,coast=null,gestureDirection=0
 let carry=null,extra=0,velocity=0,tailTimer=0
 const fallback=$('#still'),fallbackImg=$('#still img'),wash=$('#wash')
 function renderStill(i){
  if(stillIndex===i)return
  stillIndex=i
  fallback.querySelector('source').srcset='assets/p'+i+'.webp?v=14'
  fallbackImg.src='assets/d'+i+'.webp?v=14'
 }
 function drawText(t){
  const c=current(t),index=c.i
  const opacity=reduced()?1:Math.min(fade(c.first,c.first+captionRamp,t),fade(c.last,c.last-captionRamp,t))
  const tone=reduced()?+(navId[index]==='decoder'):fade(25.927,27.916,t)*fade(35.07,32.514,t)
  if(active!==index){
   active=index
   for(const a of nav)if(a.hash.slice(1)===navId[index])a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
   body.dataset.shot=c.id;body.dataset.side=c.right?'right':'left'
   for(const item of chapters){
    item.el.setAttribute('aria-hidden',item.i!==index?'true':'false')
    if(item.i!==index)item.el.inert=true
   }
   range.setAttribute('aria-valuetext',c.label)
   next.querySelector('span').textContent=index===chapters.length-1?'Back to top':index===0?'Scroll to explore':'Next'
   next.querySelector('svg').style.transform=index===chapters.length-1?'rotate(-90deg)':''
  }
  if(!scene||reduced())renderStill(index)
  if(c.el.inert!==(opacity<.35))c.el.inert=opacity<.35
  if(c.el.style.opacity!==String(opacity))c.el.style.opacity=opacity
  if(fadeValue!==opacity){wash.style.opacity=opacity;fadeValue=opacity}
  if(toneValue!==tone){body.style.setProperty('--tone',fade(.141,.8,tone));toneValue=tone}
  const hit=opacity>.52?c.project:undefined
  if(canvas.dataset.hit!==hit){
   if(hit)canvas.dataset.hit=hit
   else delete canvas.dataset.hit
  }
  range.value=t;range.style.setProperty('--pct',t/end*100+'%')
 }
 function schedule(){if(!frameId&&!document.hidden&&!viewer.open)frameId=requestAnimationFrame(tick)}
 function invalidate(){dirty=true;schedule()}
 function reflectScroll(t=position){
  aimY=nativeY=scrollAt(t)
  if(Math.abs(scrollY-nativeY)>.51)window.scrollTo(0,nativeY)
 }
 function measure(){
  const unit=narrow.matches?clamp(innerHeight*.56,364,600):clamp(innerHeight*.65,410,770)
  root.style.setProperty('--distance',Math.round(unitCount*unit)+'px')
  total=Math.max(1,root.scrollHeight-innerHeight)
  scene?.resize()
  reflectScroll()
  invalidate()
 }
 // While an automated move is running the page scrollbar is parked.
 // Move it under the camera before the browser applies the first wheel
 // delta, including when the parked scrollbar was at either end.
 function takeWheel(e){
  if(!viewer.open&&!e.ctrlKey&&e.deltaY)haltMotion()
 }
 function watchTakeover(enabled){
  if(enabled)window.addEventListener('wheel',takeWheel,{passive:false})
  else window.removeEventListener('wheel',takeWheel)
 }
 function setPlay(v){
  clearTimeout(settle);coast=null;gestureDirection=0;extra=0
  if(playing&&!v)reflectScroll()
  playing=v&&!reduced()
  watchTakeover(playing)
  if(playing){carry=null;seek=null;last=performance.now();if(position>end-.04)position=destination=0}
  play.title=playing?'Pause camera tour':'Play camera tour'
  play.setAttribute('aria-label',play.title)
  play.querySelector('use').setAttribute('href',playing?'#pause':'#play')
  invalidate()
 }
 function jump(c,animate=false){
  if(!c)return
  setPlay(false);carry=null;closeMenu()
  destination=c.t
  if(animate&&!reduced()&&Math.abs(position-c.t)<8){
   watchTakeover(true)
   seek={from:position,to:c.t,start:performance.now(),ms:clamp(260+200*Math.sqrt(Math.abs(position-c.t)),320,860)}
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
  if(current(here).i===chapters.length-1&&direction>0)c=chapters[0]
  chapter(c,true)
 }
 function haltMotion(){
  clearTimeout(settle);coast=null
  if(seek)reflectScroll()
  if(playing||seek){setPlay(false);seek=null;destination=position}
 }
 function tick(now){
  frameId=0
  if(viewer.open||document.hidden)return
  // The HTML captions and 3D camera share one presentation deadline.
  if(scene&&!reduced()&&!dirty&&now<renderNext-.6){schedule();return}
  const dt=Math.min(.082,(now-(last||now))/1000)
  last=now
  if(playing){
   position=destination=Math.min(end,position+dt)
   if(position>=end)setPlay(false)
  }else if(seek){
   const u=clamp((now-seek.start)/seek.ms)
   // Preserve the approach speed of a glide. The final tangent is zero.
   const ease=fade(0,1,u)+(seek.snap?seek.speed:1.55*u)*u*(1-u)*(1-u)
   position=seek.from+(seek.to-seek.from)*ease
   if(u===1){position=destination;seek=null;watchTakeover(false);reflectScroll()}
  }else{
   const delta=destination-position
   // Touch follows the finger closely. Wheel notches ease in over several
   // frames. Both approach the target monotonically, with no spring overshoot.
   const h=Math.min(.045,dt)
   const gain=dragging?42:coast?26:21
   const stride=h*(dragging?32:16+clamp((Math.abs(delta)-5)*2,0,20))
   const follow=delta*(1-Math.exp(-gain*h))
   const move=reduced()||Math.abs(delta)<.006?delta:stride*Math.tanh(follow/Math.max(.0001,stride))
   position+=move
   velocity=dt>0?move/dt:0
  }
  const moving=playing||!!seek||position!==destination
  if(lastPaint!==position||dirty){drawText(position);lastPaint=position}
  if(scene&&!reduced()){
   if(dirty||now>=renderNext-.6){
    // Reserve GPU time for decoding on high refresh displays. Carry the
    // fraction into the next deadline so a 60 Hz display never drops to 30.
    const interval=1000/(moving||mediaOn?60:30)
    renderNext=(renderNext>now-interval?renderNext:now)+interval
    if(renderNext>now+interval)renderNext=now+interval
    // Keep decoded video at display cadence and let the resting harbor
    // run at 30 Hz. Never resize the render target to chase frame time.
    mediaOn=scene.syncMedia(position)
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
  scene?.syncMedia(position,false)
  mediaOn=false;last=0;renderNext=0
  if(frameId)cancelAnimationFrame(frameId)
  frameId=0
 }
 function fallbackMode(){
  clearTimeout(settle);suspend();watchTakeover(false);locked=true;playing=false;seek=null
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
    await Promise.all([script('assets/three.js'),script('scene.js?v=14'),document.fonts.load('800 32px Strong')])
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
 // The browser owns the scroll gesture. Keep a separate camera target so
 // reversing can discard the outstanding distance in the previous direction.
 function aimAt(y){
  aimY=clamp(y,0,total)
  destination=timeAt(aimY*unitCount/total)
  if(performance.now()-lastRender>18)dirty=true
  schedule()
 }
 // Mobile browsers can keep reporting momentum for seconds after the
 // short camera glide ends. Ignore only that tail, never a new gesture.
 function endTail(){
  clearTimeout(tailTimer);tailTimer=0
  if(!seek&&!playing&&!dragging)reflectScroll(destination)
 }
 function waitForRest(){
  clearTimeout(tailTimer)
  tailTimer=setTimeout(endTail,150)
 }
 function finishGesture(){
  if(viewer.open||playing||seek||dragging)return
  const dir=gestureDirection
  if(coast)waitForRest()
  gestureDirection=0;coast=null
  if(!tailTimer&&Math.abs(aimY-nativeY)>.51)reflectScroll(destination)
  if(!dir||reduced())return
  const now=performance.now(),nearest=closest(destination)
  // A full swipe always stands on its own. Use the accumulated notches
  // only if this gesture would return to the same chapter again.
  const y=nearest===carry?.chapter?clamp(aimY+extra,0,total):aimY
  const chapter=y===aimY?nearest:closest(timeAt(y*unitCount/total))
  extra=0
  // Only retain input lost to a backwards correction. Never add it to
  // camera travel during a gesture, or carry it across a change of direction.
  carry=(y-scrollAt(chapter.t))*dir>0?{dir,y,chapter,until:now+1100}:null
  // The opening and closing panoramas already have room to look around.
  if(destination<=2.48||destination>=74.23)return
  const target=chapter.id==='home'?2.14:chapter.id==='contact'?74.44:chapter.t
  const delta=target-position
  destination=target
  if(Math.abs(delta)<.015){reflectScroll(target);invalidate();return}
  const ms=clamp(184+165*Math.sqrt(Math.abs(delta)),224,660)
  const speed=clamp(velocity*ms/(1000*delta),0,2.4)
  seek={from:position,to:target,start:now,ms,speed,snap:true}
  watchTakeover(true)
  invalidate()
 }
 window.addEventListener('scroll',()=>{
  const y=clamp(scrollY,0,total)
  if(viewer.open||Math.abs(y-nativeY)<.5)return
  if(tailTimer){nativeY=y;waitForRest();return}
  const delta=y-nativeY,dir=Math.sign(delta)
  nativeY=y
  clearTimeout(settle)
  if(playing||seek)haltMotion()
  if(coast){
   // Compress only the inertial tail after release, never the actual drag.
   // Longer drags have already covered more ground, so coast less.
   const drift=y-coast.from
   const travel=coast.limit*(1-Math.exp(-Math.abs(drift)/coast.limit))
   aimAt(coast.target+Math.sign(drift)*travel)
   if(performance.now()-coast.start>=188||Math.abs(drift)>2.6*coast.limit){
    finishGesture()
    return
   }
  }else{
   const reverse=(destination-position)*dir<-.012
   if(reverse)aimY=scrollAt(position)
   if(gestureDirection!==dir){
    // Count consecutive small wheel notches toward the next midpoint even
    // when the camera has already eased partway back between notches.
    if(carry&&(gestureDirection||dir!==carry.dir||performance.now()>=carry.until))carry=null
    extra=carry?dir*Math.max(0,(carry.y-aimY)*dir):0
    gestureDirection=dir
   }
   aimAt(aimY+delta)
  }
  if(!dragging)settle=setTimeout(finishGesture,coast?86:164)
 },{passive:true})
 window.addEventListener('wheel',e=>{
  if(viewer.open||e.ctrlKey||!e.deltaY)return
  if(tailTimer)endTail()
  if(!dragging&&gestureDirection){clearTimeout(settle);settle=setTimeout(finishGesture,164)}
  if(coast){coast=null;reflectScroll()}
 },{passive:true})
 window.addEventListener('touchstart',e=>{
  if(tailTimer)endTail()
  if(viewer.open||e.target===range)return
  const control=e.target.closest('button,a,input')
  if(!control||(!playing&&!seek)){
   haltMotion()
   destination=position
   reflectScroll()
  }
  gestureDirection=0;extra=0
  dragging=true;touchOrigin=nativeY
 },{passive:true})
 function release(e){
  if(!dragging||e.touches.length)return
  dragging=false
  if(!gestureDirection||viewer.open||playing||seek)return
  if(!reduced()){
   const unit=total/unitCount,drag=Math.abs(nativeY-touchOrigin)/unit
   const limit=unit*clamp(.7-.49*drag,.09,.34)
   coast={from:nativeY,target:aimY,start:performance.now(),limit}
  }
  clearTimeout(settle)
  settle=setTimeout(finishGesture,86)
 }
 for(const name of ['touchend','touchcancel'])window.addEventListener(name,release,{passive:true})
 let width=innerWidth,height=innerHeight,resizeDelay
 window.addEventListener('resize',()=>{
  clearTimeout(resizeDelay)
  resizeDelay=setTimeout(()=>{
   if(width!==innerWidth||Math.abs(height-innerHeight)>140){width=innerWidth;height=innerHeight;measure()}
   else {total=Math.max(1,root.scrollHeight-innerHeight);scene?.resize();invalidate()}
  },136)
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
 range.oninput=()=>{haltMotion();carry=null;gestureDirection=0;destination=position=+range.value;reflectScroll();invalidate()}
 document.addEventListener('visibilitychange',()=>document.hidden?suspend():invalidate())
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallbackMode()})
 canvas.addEventListener('webglcontextrestored',start)
 rm.addEventListener('change',start)
 history.scrollRestoration='manual'
 root.classList.add('js')
 measure()
 drawText(position)
 start()


 // Full project media loads only on request. The dock has its own short previews.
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
  if(item.id==='level-decoder')article.append($('#level-sets').content.cloneNode(true))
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
  if(item.id==='sweet60'){
   for(const [i,f] of item.stills.entries())sources.push([['Live test','Finding','Fix loop','Replay'][i],'assets/'+f])
  }else if(item.id==='level-decoder'){
   sources.push(['Difficulty','assets/curve.mp4'],['Compare sets','assets/comparison.mp4'],['Walkthrough','assets/analysis.mp4'])
  }else{
   if(item.demo)sources.push(['Demo','../art/'+item.demo])
   if(item.video)sources.push([item.type==='Game'?'Gameplay':'Recording','../art/'+item.video])
   for(const [i,f] of item.stills.entries())sources.push([item.id==='pressureglass-taskkeel'?['The game','Agent roles','Taskkeel check'][i]:'Image '+(i+1),'../art/'+f])
  }
  const screen=el('div',null,'media'),gallery=el('div',null,'gallery')
  function select(i){
   const [label,url]=sources[i]
   clearMedia();screen.replaceChildren()
   if(url.endsWith('.mp4')){
    const movie=el('video');movie.controls=true;movie.muted=true;movie.loop=true;movie.playsInline=true
    movie.setAttribute('aria-label',item.title+' '+label)
    movie.poster=item.id==='level-decoder'?(i===1?'assets/comparison.webp':'assets/curve.webp'):'../art/'+item.stills[0]
    movie.src=url
    movie.onerror=()=>{if(!movie.hasAttribute('src'))return
     if(item.id==='level-decoder'){movie.controls=false;movie.removeAttribute('src');movie.load()}
     else select(sources.length-1)}
    screen.append(movie);if(!rm.matches)movie.play().catch(()=>{})
   }else{
    const img=el('img');img.alt=item.title+', '+label;img.src=url
    if(item.id==='sweet60'){
     const notes=[
      'The meter shows 44 FPS at this moment. The target is 60.',
      'The full run averaged 48 FPS. Drawing the marbles together is one fix to try.',
      'I can give Cursor the report and limit how many changes it tries.',
      'With the same taps, this sample averages 59 FPS and the pauses disappear.'
     ]
     figure.querySelector('figcaption').textContent=notes[i]
     const enlarge=link('',url)
     enlarge.setAttribute('aria-label','Open full size '+label+' screenshot')
     enlarge.replaceChildren(img)
     screen.append(enlarge)
    }else screen.append(img)
   }
   ;[...gallery.children].forEach((btn,j)=>btn.setAttribute('aria-pressed',String(j===i)))
  }
  figure.append(screen)
  if(item.id==='sweet60'){
   const caption=el('figcaption',null,'sample')
   caption.setAttribute('aria-live','polite')
   figure.append(caption,el('small','Illustrative data  /  Select the image to enlarge it','hint'))
  }
  if(sources.length>1){
   sources.forEach(([name],i)=>gallery.append(button(name,()=>select(i))))
   figure.append(gallery)
  }
  wrap.append(figure,article);contents.append(wrap)
  select(id==='pressureglass-taskkeel'&&chapters[active].id==='taskkeel'?2:id==='level-decoder'&&chapters[active].id==='inspect'?1:0)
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
    image.loading='lazy';image.alt='';image.src=item.id==='level-decoder'?'assets/curve.webp':(item.id==='sweet60'?'assets/':'../art/')+item.stills[0]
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
 canvas.addEventListener('pointerdown',e=>{
  // A touch braking a swipe shouldn't also open the passing game.
  const braking=e.pointerType==='touch'&&(coast||Math.abs(position-destination)>.1)
  pressed=braking?null:[e.clientX,e.clientY]
 })
 canvas.addEventListener('pointercancel',()=>{pressed=null})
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
