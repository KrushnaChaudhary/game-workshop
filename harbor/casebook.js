// Project details live in a native dialog. Nothing here ticks or decodes while
// the visitor travels through the 3D scene.
function showStory(item,{origin,wrap,el,button,link,clearMedia,reduced,openRelated}){
 const id=item.id, [genre,scope,lead,build,steps,related]=stories[id]
 const title=el('h2',item.title),intro=el('div',null,'intro'),figure=el('figure'),article=el('article')
 const div=cls=>el('div',null,cls)
 const words=(tag,cls,value)=>el(tag,value,cls)
 const label=value=>words('p','kicker',value)
 const action=(text,run,cls)=>{const b=button(text,run);b.className=cls;return b}
 const small=()=>matchMedia('(max-width:820px)').matches
 const groupLabel=(node,name)=>{node.setAttribute('role','group');node.setAttribute('aria-label',name);return node}
 const current=(row,b)=>{for(const v of row.children)v.setAttribute('aria-pressed',String(v===b))}
 title.id='work-title'
 wrap.className='project case-'+id
 const engine=item.type==='Game'&&item.platform&&!genre.includes(item.platform)&&!scope.includes(item.platform)?item.platform:''
 intro.append(label([item.status,item.year,item.studio,engine,genre].filter(Boolean).join('   /   ')),title,words('p','lead',lead),words('p','scope',scope))
 wrap.append(intro,figure,article)
 const media=div('media'),caption=el('figcaption'),gallery=groupLabel(div('gallery'),'Project media')
 figure.append(media)
 caption.setAttribute('aria-live','polite')
 function picture(url,description,region){
  const img=el('img');img.src=url;img.alt=description;img.decoding='sync'
  const view=action('',()=>{
   const d=el('dialog',null,'enlarged'),tools=div('zoombar'),area=div('pan')
   const full=img.cloneNode(),fit=action('Zoom in',()=>{
    const zoomed=area.classList.toggle('actual')
    fit.textContent=zoomed?'Fit image':'Zoom in'
    if(!zoomed){area.scrollTo(0,0);return}
    // Centre the enlarged view on the evidence, especially on a narrow screen.
    const [x,y,w,h]=region||[0,0,100,100]
    area.scrollTo(full.offsetWidth*(x+w/2)/100-area.clientWidth/2,full.offsetHeight*(y+h/2)/100-area.clientHeight/2)
   },'fit')
   d.setAttribute('aria-label',description)
   tools.append(el('span',description),fit,action('Close',()=>d.close(),'close-zoom'))
   area.append(full);d.append(tools,area)
   d.addEventListener('close',()=>d.remove(),{once:true})
   d.onclick=e=>{if(e.target===d)d.close()}
   document.body.append(d);d.showModal()
   if(region&&small()&&img.complete)fit.click()
  },'picture')
  view.setAttribute('aria-label','Enlarge '+description)
  if(region){
   const shot=div('capture'),box=div('focus-area')
   const [left,top,width,height]=region.map(n=>n+'%')
   Object.assign(box.style,{left,top,width,height})
   const fitShot=()=>{
    // Size to the image rather than the letterbox. All coordinates stay relative.
    if(!img.naturalWidth)return
    shot.style.width=Math.min(100,100*img.naturalWidth/img.naturalHeight/1.62)+'%'
    shot.append(box)
   }
   img.onload=fitShot
   shot.append(img);view.append(shot)
   if(img.complete)fitShot()
  }else view.append(img,el('span','Enlarge ↗'))
  media.replaceChildren(view)
 }
 function choiceButtons(place,items,choose){
  items.forEach(([name],i)=>place.append(button(name,()=>choose(i))))
 }
 function sweet(){
  const focus={
   play:[10,39,31,34],start:[6,36,88,21],devices:[20,30,39,28],overview:[71,22,27,51],results:[8,55,84,31],
   textures:[18,50,74,9.5],texture:[61,32,20,28],meshes:[12,40,86,13],model:[59,21,18,35],audio:[14,54,66,7],
   frames:[59,28,15,55],pauses:[20,39,29,10],loading:[20,8,38,14],memory:[20,68,78,11],
   analytics:[20,41,77,12],log:[20,22,77,24],issues:[48,40,48,39],
   agent:[4,40,91,37],agents:[20,24,77,48],table:[3,35,93,32],build:[20,32,78,10]
  }
  const tabs=groupLabel(div('tour-tabs'),'Explore Sweet60'),picker=groupLabel(div('tour-picker'),'Views in this area')
  const explain=div('reading'),name=el('h3'),body=el('p'),count=div('count')
  const rail=div('tour-rail'),topic=Object.entries(sweetViews),all=topic.flatMap(([group,rows],k)=>rows.map((row,n)=>({k,n,row,group})))
  const license=el('span','Sweet60 interface · Sample data for Marble Garden','hint')
  const advance=delta=>set((pos+delta+all.length)%all.length)
  const controls=div('more-shots')
  let pos=0,area=-1
  controls.append(action('←',()=>advance(-1),'prev'),count,action('→',()=>advance(1),'next'))
  controls.firstChild.setAttribute('aria-label','Previous screenshot')
  controls.lastChild.setAttribute('aria-label','Next screenshot')
  media.classList.add('profiler')
  explain.setAttribute('aria-live','polite')
  explain.append(name,body)
  choiceButtons(tabs,topic,k=>set(all.findIndex(v=>v.k===k)))
  const inspect=action('Enlarge ↗',()=>media.querySelector('.picture')?.click(),'inspect')
  rail.append(license,inspect,controls)
  figure.replaceChildren(tabs,picker,media,rail,explain)
  function set(i){
   pos=i
   const {k,n,row:[key,text,heading,description],group}=all[i]
   if(area!==k){
    area=k
    current(tabs,tabs.children[k])
    picker.replaceChildren()
    const first=i-n
    choiceButtons(picker,topic[k][1].map(r=>[r[1]]),index=>set(first+index))
   }
   current(picker,picker.children[n])
   const source=k=>(['play','results','agent','table'].includes(k)?'assets/sweet60-':'stories/s60-')+k+'.webp'
   if(!navigator.connection?.saveData&&all[i+1]){
    const preload=new Image()
    preload.fetchPriority='low'
    preload.src=source(all[i+1].row[0])
   }
   picture(source(key),'Sweet60 · '+group+' / '+text+' · Sample data',focus[key])
   name.textContent=heading;body.textContent=description
   count.textContent=(i+1)+' / '+all.length
  }
  set(0)
  article.append(el('h3','What I built'),el('p',build))
  const rows=div('checks')
  for(const [a,b] of [['Same test','Recorded taps, timing and random seed. Network responses can still vary.'],['Same game','I check screenshots, game state and new console errors against the reference.'],['Keep or roll back','If a change fails the checks or the gain is unclear, the fix loop rolls it back.']]){
   const line=div('check');line.append(el('b',a),el('p',b));rows.append(line)
  }
  article.append(rows,words('p','support','For HTML5 and Three.js games in Android Chrome or a debuggable WebView. Sweet60 0.6.6.'))
 }
 function proof(){
  if(id==='level-decoder'){
   const data=document.querySelector('#level-sets').content.cloneNode(true)
   for(const tr of data.querySelectorAll('tbody tr')){
    const pair=tr.cells[1]
    if(pair.textContent.endsWith('%'))pair.style.setProperty('--change',pair.textContent)
   }
   article.append(data)
  }
  if(id==='pressureglass-taskkeel'){
   const check=div('change-log')
   for(const [event,note] of [['Passed','Checkpoint interface reviewed'],['Edited','A new notification changed the HUD'],['Stale','Taskkeel flagged the file for another check']]){
    const line=div('');line.append(el('b',event),el('span',note));check.append(line)
   }
   article.append(check)
  }
 }
 function present(){
  const sources=[]
  const movie=(label,url,desc='',poster='',portrait=false)=>sources.push({label,url,desc,poster,portrait,video:true})
  const still=(label,f,desc='',portrait=false)=>sources.push({label,url:'../art/'+f,desc,portrait})
  const ad=(name,label)=>movie(label,'stories/ad-studio-ad-'+name+'.mp4','Finished video ad made with Ad Studio.','',true)
  const portrait=item.type==='Game'&&!['mosslight','pressureglass-taskkeel','sunset-circuit','mini-golf','rann-bhumi','rummy-3d','monster-mayhem'].includes(id)
  if(id==='level-decoder'){
   movie('Difficulty','assets/curve.mp4','', 'assets/curve.webp')
   movie('Compare sets','assets/comparison.mp4','V18 Control and V19 Reorder are A/B variants in the same build. The bars show where the difficulty changed.','assets/comparison.webp')
   movie('Walkthrough','assets/analysis.mp4','Follow the first 15 levels, mechanic introductions and the rules that decide when ads appear.','assets/curve.webp')
  }else if(id==='ad-studio'){
   movie('Handover','assets/handover.mp4','','../art/'+item.stills[0])
   movie('Two games','../art/'+item.demo,'Compare Jelly Stretch and Aqua Jam. The river and the board both keep their positions when control changes hands.')
   movie('Export','../art/'+item.video,'Watch two finished videos become playable ads. The export panel checks each network’s requirements.')
   ad('color-block-rush','Color Block Rush');ad('gift-stack','Gift Stack');ad('paint-by-logic','Paint by Logic')
  }else{
   if(item.demo)movie('Demo','../art/'+item.demo,'','../art/'+item.stills[0])
   if(item.video)movie(item.type==='Game'?'Gameplay':'Recording','../art/'+item.video,item.demo?'The original recording shows the idea progressing from an early board to the finished treatment.':'','../art/'+item.stills[0],portrait)
   if(extraMovies[id])movie(item.type==='Game'?'Gameplay':'Walkthrough','stories/'+extraMovies[id]+'.mp4','','../art/'+item.stills[0],portrait)
   if(adCuts[id])ad(adCuts[id],'Finished ad')
   if(id==='h5-prototype-framework')movie('Color Block Rush','../art/color-block-rush.mp4','The same framework running behind a different mechanic.','../art/color-block-rush-0.webp',true)
   if(gameplayFrames[id]){
    gameplayFrames[id].forEach(([label,desc],i)=>sources.push({label,desc,url:'stories/'+id+'-'+i+'.webp',portrait}))
   }else for(const [i,f] of item.stills.entries()){
    const names=stillLabels[id]
    const name=names?.[i]||'Screenshot'
    // A still remains available in high resolution even when video is blocked.
    still(name,f,stillNotes[id]?.[i]||'',portrait&&item.type==='Game'&&id!=='pressureglass-taskkeel')
   }
  }
  const moments=div('moments'),selected=el('span',null,'selection')
  let guide,cueSource
  const timed=typeof steps[0]?.[0]==='number'
  const diagrams=['device-tiers','h5-kit','ui-reskin','level-lab'].includes(id)
  const setCue=i=>{
   if(selected.dataset.index===String(i))return
   selected.dataset.index=i
   for(const [j,b] of [...moments.children].entries()){
    if(j===i)b.setAttribute('aria-current','step')
    else b.removeAttribute('aria-current')
   }
   selected.textContent=i<0?'':guide[i][1]
  }
  const returnToMedia=()=>{
   const bounds=figure.getBoundingClientRect()
   if(bounds.top<42||bounds.top>innerHeight*.48)figure.scrollIntoView({block:'start',behavior:reduced()?'instant':'smooth'})
  }
  function playAt(at){
   let video=media.querySelector('video')
   if(!video||gallery.children[cueSource]?.getAttribute('aria-pressed')!=='true')video=select(cueSource,false)
   if(!video)return
   const seek=()=>{video.currentTime=at;video.onloadedmetadata=null}
   if(video.readyState>=1)seek()
   else video.onloadedmetadata=seek
   video.play().catch(()=>{})
   returnToMedia()
  }
  function select(i,auto=true){
   const o=sources[i]
   clearMedia();media.replaceChildren();media.className='media'+(o.portrait?' tall':'')
   setCue(-1)
   drawCues(i)
   current(gallery,gallery.children[i])
   caption.textContent=o.desc
   caption.hidden=!o.desc
   if(!o.video){picture(o.url,item.title+' · '+o.label);return}
   const v=el('video')
   v.setAttribute('aria-label',item.title+' · '+o.label)
   v.controls=true;v.muted=true;v.loop=!reduced();v.playsInline=true;v.preload='metadata'
   if(o.poster)v.poster=o.poster
   v.onerror=()=>{
    if(!v.isConnected||!v.hasAttribute('src'))return
    const fallback=o.poster||'../art/'+item.stills[0]
    picture(fallback,item.title+' · Still image')
    caption.textContent='Showing a still because this video could not load.'
    caption.hidden=false
   }
   if(i===cueSource&&timed){
    const sync=()=>{if(v.isConnected)setCue(guide.reduce((k,s,j)=>v.currentTime+.04>=s[0]?j:k,0))}
    v.ontimeupdate=v.onseeking=sync
    setCue(0)
   }
   v.src=o.url;media.append(v)
   if(auto&&!reduced())v.play().catch(()=>{})
   return v
  }
  const heading=el('h3')
  if(timed)heading.className='cue-heading'
  function drawCues(source){
   const next=additionalCues[sources[source]?.url]||steps
   if(guide===next)return
   guide=next
   cueSource=guide===steps?0:source
   heading.textContent=!timed?(item.type==='Game'?'Design notes':'How it works'):
    cueSource?'Inside the clip':item.type==='Game'?'Watch the moves':'Inside the demo'
   moments.replaceChildren()
   for(const [j,step] of guide.entries()){
    const [time,headline,body]=timed?step:[null,...step]
    const row=timed?action('',()=>playAt(time),'moment'):div('moment')
    const copy=div('moment-text')
    copy.append(el('b',headline),el('span',body))
    row.append(el('span',timed?Math.floor(time/60)+':'+String(Math.floor(time%60)).padStart(2,'0'):String(j+1).padStart(2,'0'),'time'),copy)
    if(timed)row.setAttribute('aria-label','Play from '+time+' seconds. '+headline+'. '+body)
    moments.append(row)
   }
  }
  drawCues(0)
  if(diagrams)diagram(id,figure,el,action)
  else{
   choiceButtons(gallery,sources.map(o=>[o.label]),i=>select(i))
   figure.append(selected)
   if(gallery.children.length>1)figure.append(gallery)
   figure.append(caption)
   const initial=id==='level-decoder'&&origin==='inspect'?1:id==='pressureglass-taskkeel'&&origin==='taskkeel'?3:0
   select(initial)
  }
  article.append(el('h3',item.type==='Game'?'My part':'What I built'),el('p',build))
  proof()
  article.append(heading,moments)
 }
 if(id==='sweet60')sweet()
 else present()
 const foot=div('evidence'),stack=div('stack')
 if(item.tech.length)stack.textContent=item.tech.join('   /   ')
 if(id!=='sweet60'){
  const details=el('details'),facts=el('ul')
  for(const fact of item.facts)facts.append(el('li',fact==='10Cr+ downloads'?'100 million+ downloads for Looper':fact))
  details.append(el('summary','Project details'),facts)
  if(item.type!=='Game'||id==='pressureglass-taskkeel'){
   for(const [heading,body] of item.steps){
    const line=el('p')
    line.append(el('b',heading),document.createTextNode(body))
    details.append(line)
   }
  }
  article.append(details)
 }
 const links=div('detail-links'),access=div('detail-links access')
 for(const [name,url] of item.links)if(/^https?:\/\//.test(url))access.append(link(name,url))
 if(access.children.length)intro.append(access)
 if(item.url)links.append(link('Original project',item.url))
 const target=projects.find(p=>p.id===related)
 const next=action('',()=>openRelated(related),'related')
 next.append(el('span','Related work'),el('b',target.title+'  →'))
 if(stack.textContent)foot.append(stack)
 if(links.children.length)foot.append(links)
 foot.append(next);article.append(foot)
}

// Static screenshots remain as source material. For internal tools with only a
// cover, explain the decision with a labelled example, never a fake product UI.
const stillNotes={
 'pressureglass-taskkeel':['The Unity build that all three agents worked on.','The same project brief goes to gameplay, art and interface agents.','A changed source file invalidates an earlier UI check.'],
 'h5-game-builder':['Seven agents share one brief, with different responsibilities.','The browser playtest comes before a separate review and replay.'],
 'mini-golf':['One of five courses. The bend makes the angle of the bounce matter.'],
 'puzzles-and-cats':['A player can see the goal, progress and reward on the same row. I worked on the systems behind those rewards.'],
 'grid-filler':['Every coloured rectangle is an answer. Its area must agree with the number inside it.'],
 'dominoes-logic':['The game confirms a valid placement immediately. I worked on the grid logic and that feedback.'],
 'planetation':['Follow the road past the highlighted car. The bend disappears behind the planet, so only part of the route is visible.'],
 'animal-park':['The middle carousel holds animals waiting for a matching car.','The front of each queue determines which colour can move next.','The train across the top shows who can leave the carousel.'],
 'sushi-stampede':['The panda has six of eight pieces left and two seconds until the next serve. Both numbers sit below the aisle.'],
 'sunset-circuit':['Development poster. The three views show the coastal route and how the camera follows a drift.'],
 'looper':['The release point and the intersection are both visible. One tap has to work on every pass around the loop.'],
 'boarding-rush':['Passengers wait on the hexagonal board. The editor I built let designers change the arrangement.'],
 'rann-bhumi':['Title artwork. I worked on the five playable classes and the shared match state.'],
 'monster-mayhem':['The view from the defence line. I scaled each wave to the number of players in the lobby.'],
 'rummy-3d':['The seats belong to a shared session. Each player needs their own hand and the same table state.'],
 'color-water-trip':['The winding route is the part I brought forward into Aqua Jam.'],
 'ue-metahuman-crowd':['A still from the Unreal Engine sequence. The shot places the camera down at street level.'],
 'break-my-game':['Project artwork. Open the playable demo to explore the shop and compare replays.'],
 'driftbrief':['The engine adapters connect project files into a map.','The setup screen for adding a project.']
}
function diagram(id,figure,el,action){
 const info={
  'device-tiers':['Runtime quality',['High','Medium','Low']],
  'ui-reskin':['Event layout',['Layout','Art pass','Check anchors']],
  'h5-kit':['Reusable systems',['Frame pacing','Save data','Graphics memory']],
  'level-lab':['Difficulty rhythm',['Levels 1–5','Levels 6–10','Levels 11–15']]
 }[id]
 const panel=el('div',null,'diagram'),head=el('p',info[0]+'  /  Example','diagram-heading')
 const tabs=el('div',null,'gallery'),surface=el('div'),note=el('figcaption')
 panel.append(head,surface)
 figure.replaceChildren(panel,tabs,note)
 const tones=['#58e4bf','#ffc660','#ff8871']
 const rect=(x,y,w,h,r,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>'
 const text=(x,y,txt,sz=19,c='#fff1d3')=>'<text x="'+x+'" y="'+y+'" fill="'+c+'" font-size="'+sz+'" font-weight="820" text-anchor="middle">'+txt+'</text>'
 const path=(d,c,w=3)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
 const crown='<path d="M197 90l17 12 16-22 17 22 17-12-7 44h-54z" fill="#ffbd35" stroke="#ffed93" stroke-width="5"/>'
 function choose(i){
  let a='',msg=''
  if(id==='device-tiers'){
   const median=[16,23,29][i]
   a+=text(230,49,'Median frame time',22)
   for(let j=0;j<28;j++){
    const h=(median+Math.sin(j*.8)*1.7+Math.cos(j*2)*1.9)*4
    a+=rect(30+14.5*j,211-h,10,h,4,tones[i])
   }
   a+=path('M19 111H438','#fff',2)+rect(320,88,105,32,8,'#fff1d3')+text(372,110,'25 ms',18,'#132d59')
   a+=text(230,267,median+' ms',45,tones[i])+text(230,304,i===2?'Step down one tier':'Keep the current tier',21)
   msg='Illustrative samples. A median over 25 ms triggers a step down. Initial quality comes from the GPU.'
  }else if(id==='level-lab'){
   for(let j=0;j<5;j++){
    const v=[0,0,1,0,2][j],h=72+v*71,x=21+j*85
    a+=rect(x,253-h,76,h,12,tones[v])+text(x+38,235,['Easy','Easy','Mid','Easy','Hard'][j],17,'#12295c')+text(x+38,286,String(1+j+i*5).padStart(2,'0'))
   }
   msg='The default sequence gives the player a breather before the hardest board in each group of five.'
  }else if(id==='ui-reskin'){
   a+=rect(71,24,318,292,33,i?'#5f4ede':'#2b4974')+rect(82,35,296,270,26,i?'#fff1ce':'#395884')
   const ink=i?'#112758':'#d0e9f6'
   a+=text(230,74,'Daily reward',27,ink)
   a+=i?crown:rect(194,84,72,54,7,'#6886ad')
   a+=text(230,179,'250 coins',30,ink)+rect(124,214,212,61,20,i?'#068263':'#6484ac')+text(230,252,'Collect',23,'#ffffff')
   if(i===2)a+=path('M230 9V325M37 244H421','#ff766a',2)+path('M124 203V292M336 203V292','#ff766a',2)
   msg=['An example layout with a title, reward and button.','The treatment changes while the positions stay fixed.','The guides check the centre line, button width and height on the screen.'][i]
  }else{
   const rows=[['Uneven frame times','Reuse the pacing fix','Check frame intervals'],['Progress lost on return','Use the save system','Reload and check progress'],['Memory keeps rising','Check resource cleanup','Repeat a round and compare']][i]
   for(let j=0;j<3;j++){
    const y=18+j*106
    a+=rect(29,y,402,78,18,'#243f70')+rect(44,y+18,44,44,13,tones[j])+text(66,y+47,'0'+(j+1),18,'#112758')+text(250,y+46,rows[j],19)
    if(j<2)a+=path('M66 '+(y+80)+'v21m-6 -6 6 6 6 -6',tones[j])
   }
   msg='Example workflow. Identify a familiar issue, bring in a proven solution, then test it in the new game.'
  }
  surface.innerHTML='<svg viewBox="0 0 460 340" role="img" aria-label="'+info[0]+' illustration">'+a+'</svg>'
  note.textContent=msg
  for(const [j,b] of [...tabs.children].entries())b.setAttribute('aria-pressed',String(j===i))
 }
 const labels=id==='device-tiers'?['16 ms','23 ms','29 ms']:info[1]
 labels.forEach((t,i)=>tabs.append(action(t,()=>choose(i),'mode')))
 choose(id==='device-tiers'?2:0)
}
