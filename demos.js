// Keep the section links in the tab order only while the mobile menu is open.
const menuToggle = $('#menu-toggle')
function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open))
}
menuToggle.onclick = () => setMenu(menuToggle.getAttribute('aria-expanded') !== 'true')
document.addEventListener('click', e => {
  if (!menuToggle.contains(e.target)) setMenu(false)
})
document.addEventListener('focusin', e => {
  if (!e.target.closest('nav')) setMenu(false)
})
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    menuToggle.focus()
  }
})

const demo = document.createElement('dialog')
demo.id = 'demo'
demo.setAttribute('aria-labelledby','demo-title')
document.body.append(demo)
let clipTimer, clipRequest
demo.onclose = () => clearTimeout(clipTimer)
demo.onclick = e => { if (e.target === demo) demo.close() }

$('#grid').addEventListener('click', e => {
  const trigger = e.target.closest('[data-demo]')
  if (!trigger) return
  const i = Number(trigger.dataset.demo)
  demo.innerHTML = `<div><form method="dialog"><button aria-label="${t('Close','Fermer')}">×</button></form>
    <h3 id="demo-title">${trigger.closest('.feature').querySelector('h3').textContent}</h3>
    <div class="demo-body"></div></div>`
  const body = demo.querySelector('.demo-body')
  demo.showModal()
  if (i === 0) return replaySigns(body)
  const images = projects[i].images
  const labels = t(shots,shotsFR)[i]
  let step = 0
  body.innerHTML = `<img alt=""><p aria-live="polite"></p>
    <div class="demo-controls"><button>${t('Previous','Précédent')}</button>
    <small></small><button>${t('Next','Suivant')}</button></div>`
  const count = i === 3 ? notes[i].length : labels.length
  function show(n) {
    step = (n + count) % count
    const slide = i === 3 ? 0 : step
    const image = body.querySelector('img')
    image.src = 'assets/' + images[slide].url
    image.alt = labels[slide]
    const [title,en,titre,fr] = notes[i][i === 3 ? step : Math.min(2,Math.floor(step*3/count))]
    body.querySelector('p').textContent = i === 3 ? t(title,titre) + ' — ' + t(en,fr) : labels[step]
    body.querySelector('small').textContent = (step+1) + ' / ' + count
  }
  const [prev,next] = body.querySelectorAll('button')
  prev.onclick = () => show(step-1)
  next.onclick = () => show(step+1)
  show(0)
})

async function replaySigns(body) {
  body.textContent = t('Loading recordings…','Chargement des enregistrements…')
  try {
    clipRequest ??= new Promise((resolve,reject) => {
      const script = document.createElement('script')
      script.src = 'sign-clips.js'
      script.onload = resolve
      script.onerror = reject
      document.head.append(script)
    })
    await clipRequest
  } catch {
    clipRequest = null
    body.textContent = t('Recording unavailable. Please try again.','Enregistrement indisponible. Réessayez.')
    return
  }
  if (!demo.open || !body.isConnected) return
  body.innerHTML = `<p>${t('Recorded hand movements from the test set. Select a sign to replay its clip.','Mouvements enregistrés lors des tests. Choisissez un signe pour revoir la séquence.')}</p>
    <div class="demo-controls"></div><canvas width="800" height="600" aria-hidden="true"></canvas>
    <p aria-live="polite"></p><button class="play"></button>`
  const surface = body.querySelector('canvas')
  const pen = surface.getContext('2d')
  const play = body.querySelector('.play')
  const colors = getComputedStyle(demo)
  let frames, index, running
  function draw() {
    pen.clearRect(0,0,800,600)
    for (const hand of frames[index][1]) {
      pen.lineWidth = 5
      pen.strokeStyle = colors.getPropertyValue('--blue')
      pen.fillStyle = colors.getPropertyValue('--ink')
      for (const chain of bones) {
        pen.beginPath()
        for (const point of chain) pen.lineTo(...hand[point])
        pen.stroke()
      }
      for (const point of hand) {
        pen.beginPath()
        pen.arc(...point,6,0,Math.PI*2)
        pen.fill()
      }
    }
    if (index === frames.length-1) return playback(false)
    if (running) clipTimer = setTimeout(() => { index++; draw() }, frames[index+1][0]-frames[index][0])
  }
  function playback(active) {
    clearTimeout(clipTimer)
    running = active
    play.textContent = active ? 'Pause' : t('Play','Lire')
    if (active && index === frames.length-1) index = 0
    if (active) draw()
  }
  play.onclick = () => playback(!running)
  for (const [label,clip] of Object.entries(signClips)) {
    const button = document.createElement('button')
    button.setAttribute('aria-pressed','false')
    button.textContent = label
    body.querySelector('.demo-controls').append(button)
    function select(auto) {
      frames = clip
      index = 0
      for (const b of button.parentNode.children) b.setAttribute('aria-pressed',String(b===button))
      body.querySelector('p:last-of-type').textContent = t('Recorded prediction','Prédiction enregistrée') + ' · ' + label
      playback(false)
      draw()
      if (auto) playback(true)
    }
    button.onclick = () => select(true)
    if (!frames) select(!reduced.matches)
  }
}
