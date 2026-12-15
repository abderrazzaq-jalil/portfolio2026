const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const root=document.documentElement
const canvas=$('canvas'), ctx=canvas.getContext('2d')
const joints=[[186,274],[142,233],[109,201],[87,169],[63,153],[139,151],[126,110],[119,79],[113,54],[174,140],[171,90],[169,55],[166,30],[209,144],[217,98],[221,69],[226,45],[241,158],[258,128],[270,105],[281,87]]
const bones=[[0,1,2,3,4],[0,5,6,7,8],[5,9,10,11,12],[9,13,14,15,16],[13,17,18,19,20],[17,0],[1,5],[0,9],[0,13]]
let wave=0,frame
function draw(now=0){
 const t=(now-wave)/1700
 const angle=wave&&t<1?Math.sin(t*5*Math.PI)*Math.sin(t*Math.PI)*.41:0
 ctx.setTransform(2,0,0,2,0,0)
 ctx.clearRect(0,0,380,320)
 ctx.translate(190,274)
 ctx.rotate(angle+.09)
 ctx.translate(-186,-274)
 const gold=getComputedStyle(root).getPropertyValue('--blue').trim()
 ctx.strokeStyle=ctx.fillStyle=gold
 for(const chain of bones){
 for(let k=1;k<chain.length;k++){
 const [x,y]=joints[chain[k-1]], [u,v]=joints[chain[k]]
 ctx.globalAlpha=.72
 ctx.lineWidth=1.35
 ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke()
 for(let n=0;n<100;n++){
 const f=n/100,a=n*2.399,r=(7+4*Math.sin(f*Math.PI))*Math.sqrt(n*73%101/101)
 ctx.globalAlpha=.22+.4*(n%5)/5
 ctx.fillRect(x+(u-x)*f+Math.sin(a)*r,y+(v-y)*f+Math.cos(a)*r,1.3,1.3)
 }
 }}
 ctx.globalAlpha=1
 joints.forEach(([x,y],i)=>{
 ctx.beginPath();ctx.arc(x,y,3.2,0,7);ctx.fill()
 if(i%4===0){ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.stroke()}
 })
 if(wave&&t<1)frame=requestAnimationFrame(draw)
 else wave=0
}
draw()
if(!reduced.matches)setTimeout(()=>{
 if(!wave&&scrollY<80&&!reduced.matches)$('#hand').click()
},850)
$('#hand').onclick=()=>{
 if(reduced.matches){$('#hand small:last-child').textContent=t('Hello!','Bonjour !');return}
 cancelAnimationFrame(frame);wave=performance.now();frame=requestAnimationFrame(draw)
}
function motion(el,frames,duration=530){
 if(!reduced.matches)return el.animate(frames,{duration,easing:'cubic-bezier(.2,.7,.25,1)'})
}
function theme(light){
 root.classList.toggle('light',light)
 $('#theme span').textContent=light?'☾':'☀'
 $('#theme').ariaLabel=lang==='fr'?(light?'Mode sombre':'Mode clair'):(light?'Dark mode':'Light mode')
 cancelAnimationFrame(frame);wave=0;draw()
}
try{theme(localStorage.ajTheme==='light')}catch{theme(false)}
$('#theme').onclick=()=>{
 const light=!root.classList.contains('light')
 const change=()=>{theme(light);try{localStorage.ajTheme=light?'light':'dark'}catch{}}
 if(reduced.matches||!document.startViewTransition){change();return}
 const transition=document.startViewTransition(change)
 transition.ready.then(()=>{
 // Stagger the bristles of a diagonal brush moving from the theme control.
 const brush=y=>'polygon(0 0,100% 0,'+Array.from({length:101},(_,i)=>(100-i)+'% '+(y-i*.36+Math.sin(i*.78)*2+Math.cos(i*4)*1.6)+'%').join(',')+')'
 root.animate([{clipPath:brush(-6)},{clipPath:brush(143)}],{duration:900,easing:'cubic-bezier(.55,.05,.22,.93)',pseudoElement:'::view-transition-new(root)'})
 }).catch(()=>{})
}
const stops=[...document.querySelectorAll('.route a')]
const track=$('.route path')
const marker=document.createElementNS('http://www.w3.org/2000/svg','circle')
marker.setAttribute('r','6')
track.after(marker)
let previousStop=-1,travel
function locate(){
 let active=stops.filter(a=>$(a.hash).getBoundingClientRect().top<=innerHeight*.32).pop()||stops[0]
 if(scrollY+innerHeight>=root.scrollHeight-4)active=stops.at(-1)
 const index=stops.indexOf(active)
 if(previousStop===index)return
 const from=Math.max(0,previousStop),start=performance.now()
 cancelAnimationFrame(travel)
 function step(now){
 const f=reduced.matches?1:Math.min(1,(now-start)/540)
 const point=track.getPointAtLength(track.getTotalLength()*(from+(index-from)*(1-(1-f)**3))/(stops.length-1))
 marker.setAttribute('cx',point.x)
 marker.setAttribute('cy',point.y)
 if(f<1)travel=requestAnimationFrame(step)
 }
 step(start)
 previousStop=index
 stops.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
addEventListener('scroll',locate,{passive:true})
addEventListener('resize',locate)
locate()
function burst(type){
 if(reduced.matches)return
 const layer=$('#effect')
 layer.replaceChildren()
 const symbols={work:'01 02 03 04',experience:'2024 2025 2026',about:'< AJ />',contact:'✉',home:'↑',git:'{ / }',network:'● ─ ●',language:'EN ⇄ FR'}
 const list=symbols[type].split(' ')
 list.forEach((v,i)=>{
 const el=document.createElement('span')
 el.textContent=v
 layer.append(el)
 const pos=(i+.5)/list.length*100
 el.style.left=pos+'%'
 el.style.top='50%'
 el.style.textShadow='0 1px 18px var(--paper)'
 const paths={
 work:['translate(-50%,65vh) rotate(20deg)','translate(-50%,-50%)','translate(-50%,-70vh)'],
 experience:['translate(-120vw,-50%)','translate(-50%,-50%)','translate(110vw,-50%)'],
 about:['translate(-50%,-50%) scale(5)','translate(-50%,-50%)','translate(-50%,-50%) scale(.1)'],
 contact:['translate(-55vw,45vh) rotate(-35deg)','translate(-50%,-50%) scale(2)','translate(55vw,-65vh) rotate(25deg)'],
 home:['translate(-50%,60vh)','translate(-50%,-50%) scale(2)','translate(-50%,-70vh)'],
 git:['translate(-50%,-50%) rotateY(90deg)','translate(-50%,-50%)','translate(-50%,50vh)'],
 network:['translate(-50%,50vh)','translate(-50%,-50%)','translate(-50%,-50%) scale(3)'],
 language:['translate(-50%,-50%) rotateX(90deg)','translate(-50%,-50%)','translate(-50%,-50%) rotateX(-90deg)']}
 el.animate(paths[type].map((transform,k)=>({transform,opacity:k===1?1:0})),{duration:760,delay:i*65,easing:'ease-in-out'}).onfinish=()=>el.remove()
 })
}
$('#lang').addEventListener('click',()=>{
 theme(root.classList.contains('light'))
 burst('language')
 document.querySelectorAll('[data-fr],.story').forEach(el=>motion(el,[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0)'}],740))
 observe()
})
const paper=$('#paper')
function closePaper(){
 if(reduced.matches){paper.close();return}
 motion(paper,[{transform:'none'},{transform:'translateY(95vh) rotate(12deg)'}],380).onfinish=()=>paper.close()
}
$('#paper button').onclick=closePaper
paper.oncancel=e=>{e.preventDefault();closePaper()}
document.addEventListener('click',e=>{
 const a=e.target.closest('a')
 if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return
 const path=a.getAttribute('href')
 if(path.startsWith('#')){
 if(path==='#education')drawJourney()
 else burst(path.slice(1))

 if(path==='#work')motion($('.f0 .stage'),[{clipPath:'inset(50% 0)'},{clipPath:'inset(0)'}],1250)
 if(path==='#experience')revealJobs()
 if(path==='#about')motion($('.columns'),[{transform:'perspective(850px) rotateY(-75deg)',opacity:0},{transform:'none',opacity:1}],1250)
 if(path==='#contact')motion($('footer h2'),[{letterSpacing:'.3em',opacity:0},{letterSpacing:'-.065em',opacity:1}],1100)
 if(path==='#home')$('#hand').click()
 }else if(path.endsWith('.pdf')&&!paper.contains(a)){
 e.preventDefault()
 $('#paper a').href=path
 $('#paper iframe').src=path
 paper.showModal()
 motion(paper,[{transform:'translateY(96vh) rotate(-8deg)',clipPath:'inset(0 0 80% 0)'},{transform:'translateY(0)',clipPath:'inset(0)'}],720)
 }else if(path.startsWith('mailto'))burst('contact')
 else if(path.includes('github'))burst('git')
 else if(path.includes('linkedin'))burst('network')
})
document.querySelectorAll('footer a[href^="https"]').forEach(a=>{a.target='_blank';a.rel='noopener'})
$('#jobs').addEventListener('toggle',e=>{
 const d=e.target
 if(d.open)motion(d.querySelector('article'),[{clipPath:'inset(0 0 100% 0)',transform:'translateY(-28px)'},{clipPath:'inset(0)',transform:'none'}])
},true)
function change(feature,step){
 const i=Number(feature.id.split('-')[1]),p=projects[i],labels=t(shots,shotsFR)[i]
 if(labels.length<2)return
 const n=slides[i]=(slides[i]+step+labels.length)%labels.length
 const stage=feature.querySelector('.stage'),old=stage.lastElementChild,img=old.cloneNode()
 img.src='assets/'+p.images[n].url
 img.alt=feature.ariaLabel+' — '+labels[n]
 stage.append(img)
 feature.querySelector('.gallery small').textContent=labels[n]+' · '+(n+1)+'/'+labels.length
 if(reduced.matches){old.remove();return}
 motion(old,[{transform:'none'},{transform:'scale(.8) rotate('+(-step*8)+'deg)',opacity:0}],400).onfinish=()=>old.remove()
 motion(img,i===1?[{transform:'translateX('+step*115+'%) rotate('+step*12+'deg)'},{transform:'none'}]:[{clipPath:step>0?'inset(100% 0 0)':'inset(0 0 100%)'},{clipPath:'inset(0)'}],580)
}
$('#grid').onclick=e=>{
 const row=e.target.closest('.feature')
 if(!row||e.target.closest('a'))return
 if(!e.target.closest('button')){
 const selection=window.getSelection()
 if(e.timeStamp-lastSwipe<400||(!selection.isCollapsed&&selection.containsNode(row,true)))return
 row.querySelector('.unfold').click()
 return
 }
 const toggle=e.target.closest('.unfold')
 if(toggle){
 const row=toggle.closest('.feature'),i=Number(row.id.split('-')[1])
 const open=row.classList.toggle('expanded')
 if(open)expanded.add(i)
 else expanded.delete(i)
 toggle.setAttribute('aria-expanded',open)
 toggle.querySelector('span').textContent=toggleLabel(open)
 row.querySelector('.fold').inert=!open
 return
 }
 const b=e.target.closest('[data-step]')
 if(b)change(b.closest('.feature'),Number(b.dataset.step))
}
let touch,lastSwipe=-Infinity
$('#grid').ontouchstart=e=>touch=e.touches[0]
$('#grid').ontouchend=e=>{
 const f=e.target.closest('.stage'),end=e.changedTouches[0]
 if(!f||!touch)return
 const dx=touch.clientX-end.clientX
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(touch.clientY-end.clientY)){
 lastSwipe=e.timeStamp
 change(f.closest('.feature'),Math.sign(dx))
 }
}
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
 if(!entry.isIntersecting)return
 const f=entry.target,i=Number(f.id.split('-')[1])
 f.querySelector('.stage').classList.add('found')
 const openings=['circle(0% at 50% 50%)','inset(0 100% 0 0)','inset(50% 0)','inset(0 38% 100% 38%)']
 motion(f.querySelector('.stage'),[{clipPath:openings[i]},{clipPath:i===0?'circle(75% at 50% 50%)':'inset(0)'}],1000)
 motion(f.querySelector('img'),[{transform:'scale(1.24) rotate('+(i%2?4:-4)+'deg)'},{transform:'none'}],1300)
 motion(f.querySelector('.story'),[{transform:'translateY(35px)',opacity:0},{transform:'none',opacity:1}],820)
 observer.unobserve(f)
}),{threshold:.12})
function observe(){observer.disconnect();document.querySelectorAll('.feature').forEach(f=>observer.observe(f))}
observe()
$('#grid').addEventListener('pointermove',e=>{
 const stage=e.target.closest('.stage')
 if(!stage||e.pointerType!=='mouse')return
 const r=stage.getBoundingClientRect()
 const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height
 stage.style.setProperty('--focus',x*100+'% '+y*100+'%')
 stage.classList.add('inspect')
 stage.onpointerleave=()=>stage.classList.remove('inspect')
})
$('#jobs').addEventListener('click',e=>{
 const row=e.target.closest('summary')?.parentElement
 if(!row?.open||reduced.matches)return
 e.preventDefault()
 const panel=row.querySelector('article')
 motion(panel,[{height:panel.offsetHeight+'px',opacity:1,overflow:'hidden'},{height:'0px',paddingBottom:'0px',opacity:0,overflow:'hidden'}],300).onfinish=()=>row.open=false
})
function revealJobs(){
 const jobs=$('#jobs')
 jobs.classList.remove('tracing')
 void jobs.offsetWidth
 jobs.classList.add('tracing')
 jobs.querySelectorAll('details').forEach((el,i)=>{
 const animation=motion(el,[{transform:'translateX(-12px)',opacity:.25},{transform:'none',opacity:1}],540)
 if(animation)animation.effect.updateTiming({delay:140*i,fill:'backwards'})
 })
}
const experienceObserver=new IntersectionObserver(entries=>{
 if(entries[0].isIntersecting){
 revealJobs()
 experienceObserver.disconnect()
 }
},{threshold:.17})
experienceObserver.observe($('#jobs'))
function drawJourney(){
 if(reduced.matches)return
 const path=$('.cap path'),length=path.getTotalLength()
 path.animate([{strokeDasharray:String(length),strokeDashoffset:length},{strokeDasharray:String(length),strokeDashoffset:0}],{duration:1100,easing:'ease-out'})
 document.querySelectorAll('.prior .degree').forEach((el,i)=>el.animate([{opacity:.25,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:500,delay:i*140,fill:'backwards'}))
}
const campusObserver=new IntersectionObserver(entries=>{
 if(entries[0].isIntersecting){drawJourney();campusObserver.disconnect()}
},{threshold:.18})
campusObserver.observe($('#education'))



