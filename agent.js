(function(){
const agentReduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- AI agent "Nova" ----------
   Runs fully in the browser (no server, no API key). It answers from PROFILE below,
   and can take actions such as scrolling to the right section. Edit PROFILE with your real details. */
const PROFILE = {
  name: 'Pranav Gaikwad',
  degree: 'B.Tech in Your Branch', college: 'Ajeenkya DY Patil School of Engineering', years: '2022 – 2028', cgpa: '8.9 / 10',
  skills: ['HTML & CSS', 'JavaScript', 'Python', 'React', 'Git & GitHub', 'problem solving'],
  projects: [
    ['Project One', 'one sentence on what it does'],
    ['Project Two', 'one sentence on what you built'],
    ['Project Three', 'one sentence on the result']
  ],
  email: 'pranavgaikwad977@gmail.com', phone: '+91 7558307510', linkedin: 'linkedin.com/in/pranav-gaikwad-834751332', github: 'github.com/gaikwadpranav977-dev',
  languages: 'English and Hindi', bestWay: 'email, and I usually reply within a day'
};
const INTENTS = [
  { k: /cgpa|gpa|grade|marks|score|college|educat|degree|stud|universit/, go: '#about', status: 'Checking the education section…',
    a: p => `${p.name} is pursuing a ${p.degree} at ${p.college} (${p.years}) with a CGPA of ${p.cgpa}.` },
  { k: /skill|stack|tool|tech|programming|coding|good at|know/, go: '#skills', status: 'Scanning the skills section…',
    a: p => `Core skills: ${p.skills.join(', ')}. I'll scroll you to the skills section.` },
  { k: /project|built|made|portfolio|experience/, go: '#work', status: 'Opening the projects…',
    a: p => 'Featured work: ' + p.projects.map(x => `${x[0]} (${x[1]})`).join('; ') + '.' },
  { k: /speak|communicat|language|english|hindi/, go: '#contact', status: 'Looking up communication details…',
    a: p => `${p.name} communicates in ${p.languages}. Preferred contact: ${p.bestWay}.` },
  { k: /contact|email|mail|phone|call|reach|hire|linkedin|github|whatsapp|connect|message|talk|intern|job/, go: '#contact', status: 'Finding the best way to reach out…',
    a: p => `You can reach ${p.name} at ${p.email} or ${p.phone}. LinkedIn: ${p.linkedin}. GitHub: ${p.github}.` },
  { k: /who|about|intro|yourself|hello|\bhi\b|hey/, go: '#about', status: 'Reading the intro…',
    a: p => `Hi! I'm Nova, the AI agent on ${p.name}'s portfolio. ${p.name} studies ${p.degree} at ${p.college} and builds with ${p.skills.slice(0, 4).join(', ')}.` }
];
const CHIPS = ['CGPA & college', 'Skills', 'Projects', 'How to contact', 'Languages'];
const el = id => document.getElementById(id);
const agent = el('agent'), msgs = el('msgs'), fab = el('fab');
let greeted = false, busy = false;
const sleep = ms => new Promise(r => setTimeout(r, agentReduce ? 0 : ms));

function add(cls, text){
  const d = document.createElement('div'); d.className = 'm ' + cls; d.textContent = text;
  msgs.appendChild(d); msgs.scrollTop = msgs.scrollHeight; return d;
}
async function typeOut(node, text){
  if (agentReduce) { node.textContent = text; return; }
  node.textContent = '';
  for (let i = 0; i < text.length; i++) {
    node.textContent += text[i];
    if (i % 3 === 0) { msgs.scrollTop = msgs.scrollHeight; await sleep(14); }
  }
}
async function ask(q){
  if (busy || !q.trim()) return; busy = true;
  add('me', q);
  const hit = INTENTS.find(i => i.k.test(q.toLowerCase()));
  const status = add('status', hit ? hit.status : 'Thinking…');
  const dots = add('bot', ''); dots.innerHTML = '<span class="dots"><span></span><span></span><span></span></span>';
  await sleep(750);
  status.remove();
  const answer = hit ? hit.a(PROFILE)
    : `I can tell you about ${PROFILE.name}'s CGPA and college, skills, projects, languages, or how to get in touch. Try one of the buttons below.`;
  await typeOut(dots, answer);
  if (hit && hit.go) { await sleep(300); document.querySelector(hit.go).scrollIntoView({ behavior: agentReduce ? 'auto' : 'smooth', block: 'start' }); }
  busy = false;
}
function open(){
  agent.classList.add('open'); agent.setAttribute('aria-hidden', 'false'); fab.style.display = 'none';
  if (!greeted) { greeted = true; ask('hello'); }
  setTimeout(() => el('q').focus(), 300);
}
function close(){ agent.classList.remove('open'); agent.setAttribute('aria-hidden', 'true'); fab.style.display = ''; }
CHIPS.forEach(c => { const b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.onclick = () => ask(c); el('chips').appendChild(b); });
el('form').addEventListener('submit', e => { e.preventDefault(); const i = el('q'); const v = i.value; i.value = ''; ask(v); });
fab.onclick = open; el('pill').onclick = open; el('close').onclick = close;
addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();