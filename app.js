const $=s=>document.querySelector(s)
let lang='en'
const t=(a,b)=>lang==='en'?a:b
const tags=items=>items.map(x=>'<span class="tag">'+x+'</span>').join('')
const roles=[
['Akdital','06 – 08 / 2026','Casablanca','React · Node.js · MySQL','Software Development Intern','Stage en développement logiciel','I built a training and HR platform where employees can listen to podcasts, take quizzes and check their progress. I also added leave requests, internal documents and messaging with HR and managers.','J’ai développé une plateforme où les salariés peuvent écouter des podcasts et évaluer leurs acquis avec des quiz. J’y ai intégré les demandes de congés, les documents internes et la messagerie avec les RH et les responsables.'],
['Hera Consulting Group','04 – 06 / 2025','Casablanca','Next.js · PostgreSQL · Git','Software Engineering Intern','Stage en génie logiciel','I updated the CRM so sales staff could review client history and track leads through follow-up. I also revised the PostgreSQL queries behind these views.','J’ai adapté le CRM pour que les commerciaux puissent consulter l’historique client et suivre les prospects jusqu’à la relance. J’ai aussi retravaillé les requêtes PostgreSQL associées.'],
['Tribunal de Première Instance','04 – 06 / 2024','Khénifra','React · Node.js · MySQL','Software Development Intern','Stage en développement logiciel','I built a QR check-in system for court staff and a dashboard that turns check-ins into weekly and monthly attendance reports for administrators.','J’ai développé un système de pointage par QR code pour le personnel du tribunal. Mon tableau de bord regroupe les pointages en rapports hebdomadaires et mensuels pour l’administration.']]
const toolGroups=[
 ['Development','Développement',['Java','JavaScript','React','Next.js','Node.js','Django','Spring Boot','FastAPI','Android Studio','Git','Docker']],
 ['Data & AI','Données et IA',['Python','SQL','PostgreSQL','MySQL','SQLite','PyTorch','Scikit-learn','OpenCV','MediaPipe']]
]
const stillTools=matchMedia('(prefers-reduced-motion: reduce)')
let pausedTools=stillTools.matches
function setToolMotion(){
 const btn=$('#pause-tools')
 btn.setAttribute('aria-pressed',String(pausedTools))
 btn.textContent=pausedTools?t('Play','Défiler'):'Pause'
 $('#skills').classList.toggle('still',pausedTools)
}
function renderTools(){
 $('#skills').innerHTML=toolGroups.map(([en,fr,items],i)=>{
 const entries=items.map(x=>'<span>'+x+'</span>').join('')
 const group='<div class="items" aria-hidden="true">'+entries+'</div>'
 return `<div class="band"><div class="channel">${t(en,fr)}</div><div class="window"><div class="crawl" style="--period:${items.join('').length*.52+items.length*3.2}s"><div class="items">${entries}</div>${group.repeat(4)}</div></div></div>`
 }).join('')
 setToolMotion()
}
$('#pause-tools').onclick=()=>{pausedTools=!pausedTools;setToolMotion()}
stillTools.onchange=e=>{if(e.matches){pausedTools=true;setToolMotion()}}
function render(){
 document.documentElement.lang=lang
 $('#lang').textContent=t('FR','EN')
 document.querySelectorAll('[data-fr]').forEach(el=>{
 el.dataset.en??=el.textContent
 el.textContent=el.dataset[lang]
 })
 $('#grid').innerHTML=projects.map(feature).join('')
 const previous=[...document.querySelectorAll('#jobs details')].map(d=>d.open)
 $('#jobs').innerHTML=roles.map(([name,date,city,tech,a,b,c,d],i)=>`<details ${(previous[i]??(i===0))?'open':''}><summary><small>${date}</small><strong>${name}</strong></summary><article>${t(a,b)} · ${city}<p>${t(c,d)}</p><small>${tech}</small></article></details>`).join('')
 renderTools()
}
const names=['SignBridge','Smart422','Teaching workload','Internship matching']
const shots=[
 ['Live recognition'],
 ['Overview','Roles','Dashboard','Equipment','Records'],
 ['Overview','Administration','Timetable','Faculty','Students','Forecast','Allocation','Statistics'],
 ['Mobile app']
]
const shotsFR=[['Reconnaissance en direct'],['Accueil','Rôles','Tableau de bord','Équipement','Registres'],['Accueil','Administration','Planning','Enseignants','Étudiants','Prévisions','Répartition','Statistiques'],['Application mobile']]
const slides=[0,0,1,0]
const expanded=new Set()
const notes=[
 [
 ['Hand tracking','MediaPipe follows hand landmarks frame by frame. Their positions become the input for the recognition model.','Suivi des mains','MediaPipe repère les points clés de la main sur chaque image. Leurs positions alimentent le modèle de reconnaissance.'],
 ['Sequence recognition','A bidirectional LSTM reads the motion over time. CTC lets it recognize a sequence without marking the start and end of each sign.','Reconnaissance','Un LSTM bidirectionnel analyse le mouvement. La méthode CTC permet de reconnaître une séquence sans délimiter chaque signe.'],
 ['Live feedback','The interface pairs each prediction with a confidence score and includes a separate view of the training data.','Retour en direct','L’interface associe chaque prédiction à un score de confiance et propose une vue des données d’entraînement.']
 ],[
 ['Four roles','I mapped the tasks of agronomy, golf operations, general operations and greenkeeping before defining each workspace.','Quatre métiers','J’ai étudié les tâches des équipes agronomie, golf, exploitation et entretien avant de définir leurs espaces.'],
 ['Role selection','The role screen routes staff to the modules they use. For example, the agronomy dashboard brings soil analysis and turf management together.','Choix du rôle','Chaque équipe accède à ses modules. Le tableau de bord agronomique réunit par exemple l’analyse des sols et la gestion du gazon.'],
 ['Shared platform','I used Next.js and Node.js for the web application, with PostgreSQL storing the data behind the different workspaces.','Plateforme commune','J’ai utilisé Next.js et Node.js pour l’application web et PostgreSQL pour les données des différents espaces.']
 ],[
 ['Planning','Administrators at the Faculty of Sciences in Meknès can forecast teaching hours and distribute courses among instructors.','Planification','À la Faculté des Sciences de Meknès, les administrateurs peuvent prévoir les volumes horaires et répartir les cours entre enseignants.'],
 ['Timetables','One set of course assignments feeds separate schedules for students and lecturers. Teachers also have a personal dashboard.','Emplois du temps','Les affectations alimentent les plannings étudiants et enseignants. Chaque enseignant dispose aussi de son tableau de bord.'],
 ['Workload review','The statistics view brings teaching hours together so administrators can review how the workload is distributed.','Suivi des charges','La vue statistique regroupe les heures de cours pour permettre à l’administration de vérifier la répartition des charges.']
 ],[
 ['Android client','I built the student interface in Java with Android Studio. Students can browse offers and see recommendations in the same app.','Application Android','J’ai développé l’interface en Java avec Android Studio. Les étudiants y consultent les offres et les recommandations.'],
 ['Local storage','SQLite handles data on the phone, keeping local storage separate from the Python matching logic.','Stockage local','SQLite gère les données sur le téléphone, indépendamment de la logique de recommandation en Python.'],
 ['Matching','The Android client exchanges JSON with a Python service over a REST API to retrieve suggested internships.','Recommandations','L’application échange des données JSON avec un service Python via une API REST pour récupérer les stages suggérés.']
 ]]
function toggleLabel(open){return open?t('Less','Réduire'):t('Details','Détails')}
function feature(p,i){
 const open=expanded.has(i)
 const n=slides[i], labels=t(shots,shotsFR)[i]
 const title=t(names[i],['SignBridge','Smart422','Charge horaire','Offres de stage'][i])
 const category=t(['Computer vision','Golf & agronomy','University scheduling','Android & AI'][i],['Vision par ordinateur','Golf et agronomie','Gestion universitaire','Android et IA'][i])
 return `<section class="feature f${i}${open?' expanded':''}" id="project-${i}" aria-label="${title}">
 <div class="story"><small>0${i+1} / ${category}</small><h3>${title}</h3>
 <p>${t([
 'I built a prototype to recognize five signs in French Sign Language. It correctly classified all 22 isolated test clips. All 107 recordings came from one signer, so performance on new signers is still unknown.',
 'I built a golf club platform with dedicated workspaces for agronomy, greenkeeping and two operations teams.',
 'I brought schedules, course assignments and teaching hours together so faculty in Meknès can compare planned and completed workloads.',
 'I connected a Java Android app to a Python recommendation engine that matches students with internship offers.'
 ][i],[
 'Mon modèle reconnaît cinq signes de la langue des signes française. Il a identifié les 22 vidéos de test de signes isolés. Les 107 vidéos proviennent d’une seule personne. Les performances sur d’autres personnes restent à évaluer.',
 'J’ai créé une plateforme de gestion de golf avec quatre espaces adaptés aux équipes d’agronomie, d’entretien et d’exploitation.',
 'J’ai regroupé les emplois du temps, les affectations et les heures de cours pour comparer les charges prévues et réalisées à la Faculté des Sciences de Meknès.',
 'J’ai relié une application Android en Java à un moteur de recommandation en Python pour proposer des stages adaptés à chaque étudiant.'
 ][i])}</p><div>${tags(p.tags)} <button class="repo preview" data-demo="${i}">${i===0?t("Replay signs","Revoir les signes"):t("Walkthrough","Visite guidée")} ↗</button>${i===3?"":` <a class="repo" href="${p.githubUrl}" target="_blank" rel="noopener">${t("Source","Code")} ↗</a>`}</div>
 <button class="unfold" aria-expanded="${open}" aria-controls="notes-${i}"><span>${toggleLabel(open)}</span><i aria-hidden="true"></i></button></div>
 <div class="screens"><div class="stage"><img src="assets/${p.images[n].url}" alt="${title} — ${labels[n]}"></div>
 ${labels.length>1?`<div class="gallery"><button data-step="-1" aria-label="${t('Previous','Précédent')}">←</button><small aria-live="polite">${labels[n]} · ${n+1}/${labels.length}</small><button data-step="1" aria-label="${t('Next','Suivant')}">→</button></div>`:''}</div>
 <div class="fold" id="notes-${i}" ${open?'':'inert'}><div><div class="steps">${notes[i].map(([a,b,c,d],j)=>`<div><strong>${t(a,c)}</strong><p>${t(b,d)}</p></div>`).join('')}</div></div></div></section>`
}
$('#lang').onclick=()=>{lang=t('fr','en');render()}
function clock(){$('time').textContent=new Date().toLocaleTimeString('fr-FR',{timeZone:'Europe/Paris',hour:'2-digit',minute:'2-digit'})}
clock()
setInterval(clock,10000)
render()

document.querySelectorAll('.cv-picker').forEach(picker => {
 const button = picker.querySelector('button')
 const menu = picker.querySelector('.cv-menu')
 function setOpen(open) {
  menu.hidden = !open
  button.setAttribute('aria-expanded', String(open))
 }
 button.addEventListener('click', () => setOpen(menu.hidden))
 menu.addEventListener('click', () => setOpen(false))
 picker.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menu.hidden) {
   setOpen(false)
   button.focus()
  }
 })
 function dismiss(event) {
  if (!picker.contains(event.target)) setOpen(false)
 }
 document.addEventListener('click', dismiss)
 document.addEventListener('focusin', dismiss)
})
