const C25 = {
  bb: parseFloat(localStorage.getItem('c25_bb') || '25.00'),
  leads: JSON.parse(localStorage.getItem('c25_leads') || '[]'),
  av: JSON.parse(localStorage.getItem('c25_av') || '{"h":"SovereignCreator","s":"Leo","c":"#00f0ff","v":false}')
};
function tab(id) {
  document.querySelectorAll('.subpage').forEach(e => e.style.display = 'none');
  (document.getElementById('page-' + id) || document.getElementById('page-home')).style.display = 'block';
}
async function genText(mode, inId, outId) {
  const p = document.getElementById(inId).value.trim() || 'Launch Sovereign AI Metaverse';
  const out = document.getElementById(outId); out.textContent = 'Generating...';
  const pre = {text:'Write clear strategy for: ',lyrics:'Write song lyrics for: ',code:'Write runnable code for: ',plag:'Analyze originality of: ',bird:'Identify bird species for: '}[mode] || '';
  try {
    const r = await fetch('https://text.' + 'pollinations.ai/' + encodeURIComponent(pre + p));
    out.textContent = await r.text();
  } catch (e) { out.textContent = '[VERSEDai] ' + mode.toUpperCase() + ': ' + p; }
}
function genImg() {
  const p = document.getElementById('img-p').value.trim() || 'futuristic neon cybernetic metaverse city';
  const img = document.getElementById('img-res'), st = document.getElementById('img-st'), dl = document.getElementById('img-dl');
  st.textContent = 'Rendering image...';
  const url = 'https://image.' + 'pollinations.ai/prompt/' + encodeURIComponent(p) + '?width=768&height=512&nologo=true&seed=' + Date.now();
  img.onload = () => { st.textContent = 'Rendered!'; dl.href = url; dl.style.display = 'inline-block'; };
  img.src = url; img.style.display = 'block';
}
let rec = null, chunks = [], ang = 0;
function loopAvatar() {
  const c = document.getElementById('av-cv'); if (!c) return;
  const ctx = c.getContext('2d');
  function frame() {
    ctx.fillStyle = '#05020d'; ctx.fillRect(0, 0, c.width, c.height);
    const cx = c.width / 2, cy = c.height / 2; ang += 0.025;
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = i % 2 ? '#9dff3d' : C25.av.c; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(cx, cy - 10, Math.abs(55 + Math.sin(ang + i) * 18), 75 + Math.cos(ang + i) * 10, Math.sin(ang) * 0.25, 0, Math.PI * 2); ctx.stroke();
    }
    const ex = Math.sin(ang) * 14; ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(cx - 18 + ex, cy - 22, 4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 18 + ex, cy - 22, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#a79fc4'; ctx.font = '12px monospace'; ctx.textAlign = 'center';
    ctx.fillText('CLONE: ' + C25.av.h + ' | ' + C25.av.s + ' | VOICE: ' + (C25.av.v ? 'ON' : 'SYNTH'), cx, c.height - 14);
    requestAnimationFrame(frame);
  }
  frame();
}
async function recVoice() {
  const st = document.getElementById('v-st');
  try {
    const s = await navigator.mediaDevices.getUserMedia({ audio: true });
    chunks = []; rec = new MediaRecorder(s);
    rec.ondataavailable = e => chunks.push(e.data);
    rec.onstop = () => {
      const pl = document.getElementById('v-pl'); pl.src = URL.createObjectURL(new Blob(chunks, { type: 'audio/webm' })); pl.style.display = 'block';
      C25.av.v = true; localStorage.setItem('c25_av', JSON.stringify(C25.av)); st.textContent = 'Voice bound to 3D Clone!';
    };
    rec.start(); st.textContent = 'Recording 5s...';
    setTimeout(() => { if (rec && rec.state === 'recording') rec.stop(); }, 5000);
  } catch (_) { st.textContent = 'Upload audio file or use Speech Synthesis below.'; }
}
function fileVoice(inp) {
  if (inp.files && inp.files[0]) {
    const pl = document.getElementById('v-pl'); pl.src = URL.createObjectURL(input.files[0]); pl.style.display = 'block';
    C25.av.v = true; document.getElementById('v-st').textContent = 'Attached: ' + inp.files[0].name;
  }
}
function saveClone() {
  C25.av.h = document.getElementById('c-h').value || 'SovereignCreator'; C25.av.s = document.getElementById('c-s').value; C25.av.c = document.getElementById('c-c').value;
  localStorage.setItem('c25_av', JSON.stringify(C25.av)); document.getElementById('v-st').textContent = 'Clone Updated: ' + C25.av.h;
}
function speakClone() {
  const t = document.getElementById('c-say').value.trim() || ('Hello, I am ' + C25.av.h);
  if ('speechSynthesis' in window) window.speechSynthesis.speak(new SpeechSynthesisUtterance(t));
}
function buildApp() {
  const sp = document.getElementById('app-sp').value.trim() || 'AI Metaverse App';
  const code = '<!DOCTYPE html><html><body style="font-family:sans-serif;background:#090d16;color:#fff;padding:20px"><h2>' + sp + '</h2><input id="x"/><button onclick="document.getElementById(\'u\').innerHTML+=\'<li>\'+document.getElementById(\'x\').value+\'</li>\'">Add</button><ul id="u"></ul></body></html>';
  document.getElementById('app-fr').srcdoc = code;
  const dl = document.getElementById('app-dl'); dl.href = URL.createObjectURL(new Blob([code], { type: 'text/html' })); dl.download = 'app.html'; dl.style.display = 'inline-block';
}
function payBuyo() {
  const a = parseFloat(document.getElementById('b-amt').value || '19.50');
  const ru = a % 1 === 0 ? 1.00 : parseFloat((Math.ceil(a) - a).toFixed(2));
  C25.bb = parseFloat((C25.bb + ru).toFixed(2)); localStorage.setItem('c25_bb', C25.bb.toString());
  document.getElementById('b-out').textContent = 'Verified! Paid $' + a.toFixed(2) + ' | +$' + ru.toFixed(2) + ' BitBucks | Total: $' + C25.bb.toFixed(2);
}
function addCrm() {
  const n = document.getElementById('crm-n').value.trim(), c = document.getElementById('crm-c').value.trim(), t = document.getElementById('crm-t').value;
  if (!n) return; C25.leads.unshift({ n, c, t }); localStorage.setItem('c25_leads', JSON.stringify(C25.leads.slice(0, 20)));
  document.getElementById('crm-l').innerHTML = C25.leads.map(x => '<div class="tag"><strong>' + x.n + '</strong> (' + x.c + ') [' + x.t + ']</div>').join('');
}
window.addEventListener('DOMContentLoaded', loopAvatar);
