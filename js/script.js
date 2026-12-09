// EDITABLE CONTENT: replace samples with genuine details. Empty URLs open a helpful preview.
const skills = {
 'Programming languages':['C','Python','Java','JavaScript'],
 'Web development':['HTML','CSS','JavaScript'],
 'Computer science fundamentals':['Data Structures and Algorithms','Object-Oriented Programming','Database Management Systems','Computer Networks','Operating Systems'],
 'Tools and platforms':['Git and GitHub','VS Code','MySQL','Linux basics']
};
const achievements = [
 ['Academic','Academic milestone','Add a genuine semester result, subject award or department recognition.'],
 ['Programming','Coding challenge','Add a verified HackerRank challenge, coding competition or algorithm exercise.'],
 ['Project','Project milestone','Document a completed portfolio, calculator, Python or database application.'],
 ['Technical event','Technical participation','Add a real hackathon, workshop, project presentation or paper presentation.'],
 ['Learning','Learning milestone','Add a completed course, NPTEL certificate or programming learning challenge.'],
 ['Leadership & community','Community contribution','Add genuine volunteering, club work or peer-learning sessions.']
];
const projects = [
 ['Personal Portfolio Website','A responsive website to document my learning.','HTML, CSS, JavaScript','</>'],
 ['Simple Calculator','Perform basic arithmetic with a web interface.','HTML, CSS, JavaScript','±'],
 ['Student Record Management System','Store and manage student records.','Python','PY'],
 ['To-Do List Application','Create, complete and remove tasks.','JavaScript','✓'],
 ['Library Management System','Manage books and borrowing records.','Python, MySQL','DB'],
 ['Number Guessing Game','Practice loops, conditions and random numbers.','Python','?'],
 ['Tic-Tac-Toe Game','Practice game logic and interactive interfaces.','HTML, CSS, JavaScript','× ○']
];
const certificates = ['Programming','Python','Web development','Database','Technical workshop','Online course completion'];
const activities = ['College workshop','Technical seminar','Coding bootcamp','Hackathon','Department activity','Tech fest','Volunteering','Peer-learning session'];
// Build repeated cards from the editable arrays above.
const $ = id => document.getElementById(id);
function element(tag, text, className){const node=document.createElement(tag);if(text)node.textContent=text;if(className)node.className=className;return node;}
function action(label,title,message,url=''){if(url){const a=element('a',label,'button');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}const b=element('button',label,'outline');b.type='button';b.addEventListener('click',()=>showPreview(title,message));return b;}
function card(parent, title, description, placeholder, className=''){const a=element('article','',''+className);if(placeholder)a.append(element('div',placeholder,'placeholder'));a.append(element('h3',title),element('p',description));parent.append(a);return a;}
Object.entries(skills).forEach(([group,items])=>{const a=card($('skill-grid'),group,'Learning roadmap · Edit your current level');items.forEach(item=>a.append(element('span',item,'tag')));});
function renderAchievements(category='All'){$('achievement-grid').replaceChildren();achievements.filter(a=>category==='All'||a[0]===category).forEach(([category,title,description,date='Add date / academic year',proof='',link=''])=>{const a=card($('achievement-grid'),title,description,'Proof image placeholder');a.prepend(element('span','SAMPLE · '+category,'tag'));a.append(element('p',date),action('View proof',title,'Add your genuine proof image or certificate URL.',proof),action('Relevant link',title,'Add a verified external link.',link));});}
['All',...new Set(achievements.map(a=>a[0]))].forEach(category=>{const b=element('button',category,'filter');b.setAttribute('aria-pressed',category==='All');b.onclick=()=>{document.querySelectorAll('.filter').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');renderAchievements(category);};$('filters').append(b);});renderAchievements();
projects.forEach(([title,description,tech,symbol,repo='',demo=''])=>{const a=card($('project-grid'),title,description,symbol,'project');a.prepend(element('span','PROJECT IDEA','tag'));tech.split(', ').forEach(t=>a.append(element('span',t,'tag')));const row=element('div','','actions');row.append(action('GitHub',title,'Add the repository URL after building this project.',repo),action('Live demo',title,'Add a working demo URL when available.',demo));a.append(row);});
certificates.forEach(title=>{const a=card($('certificate-grid'),title+' certificate','Issuer: Add organization · Date: Add completion date','Certificate placeholder');a.prepend(element('span','NOT YET VERIFIED','tag'));a.append(action('View certificate',title,'No certificate uploaded. Replace this placeholder with a genuine certificate link.'));});
activities.forEach(title=>{const a=card($('activity-list'),title,'Sample entry — add event details and your role.');a.prepend(element('small','Add event date'));});
// Accessible preview dialog for links that have not yet been supplied.
function showPreview(title,message){$('preview-title').textContent=title;$('preview-text').textContent=message;$('preview').showModal();}
document.querySelectorAll('[data-preview]').forEach(b=>b.onclick=()=>showPreview(...b.dataset.preview.split('|')));$('close').onclick=()=>$('preview').close();
// Mobile navigation and active section tracking.
$('menu').onclick=()=>{const open=$('links').classList.toggle('open');$('menu').setAttribute('aria-expanded',open);};
const links=[...document.querySelectorAll('#links a')];links.forEach(a=>a.onclick=()=>{$('links').classList.remove('open');$('menu').setAttribute('aria-expanded','false');});
const sections=[...document.querySelectorAll('main section')];function updateScroll(){let current=sections[0];sections.forEach(s=>{if(s.getBoundingClientRect().top<=150)current=s;});links.forEach(a=>{const active=a.hash==='#'+current.id;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});$('top').hidden=window.scrollY<400;}
window.addEventListener('scroll',updateScroll,{passive:true});updateScroll();$('top').onclick=()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
// Theme preference is saved when browser storage is available.
try{document.body.classList.toggle('light',localStorage.getItem('portfolio-theme')==='light');}catch(e){}$('theme').onclick=()=>{document.body.classList.toggle('light');try{localStorage.setItem('portfolio-theme',document.body.classList.contains('light')?'light':'dark');}catch(e){}};
// Reveal sections once; skip motion for visitors who prefer reduced motion.
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target);}}),{threshold:.08});sections.slice(1).forEach(s=>{s.classList.add('reveal');observer.observe(s);});}const phrase='BCA 1st-Year Student';let i=0;$('typing').textContent='';const timer=setInterval(()=>{$('typing').textContent=phrase.slice(0,++i);if(i>=phrase.length)clearInterval(timer);},65);}
// Local validation only: no network request or fake success message.
$('contact-form').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;const values=new FormData(form);if([...values.values()].some(v=>!v.trim())){$('form-status').textContent='Please fill every field with meaningful text.';return;}if(form.checkValidity())$('form-status').textContent='Your message passes validation. It has NOT been sent because no backend is connected.';});$('year').textContent=new Date().getFullYear();
