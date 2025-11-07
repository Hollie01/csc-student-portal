// Mobile nav toggle (if you add a burger later)
const qs = s => document.querySelector(s);

// Animate on view
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  })
},{threshold:.12});
document.querySelectorAll('[data-animate]').forEach(el => io.observe(el));

// Demo: progress bar fill on dashboard
function setProgress(selector, percent){
  const el = document.querySelector(selector);
  if(!el) return;
  el.style.width = Math.max(0, Math.min(100, percent)) + '%';
}

// Currency helper for NGN
function ngn(n){ return new Intl.NumberFormat('en-NG',{style:'currency',currency:'NGN', maximumFractionDigits:0}).format(n); }

// Simple toast
export function toast(msg){
  const t = document.createElement('div');
  t.textContent = msg;
  Object.assign(t.style,{
    position:'fixed', left:'50%', bottom:'24px', transform:'translateX(-50%)',
    background:'#10161f', border:'1px solid #223141', color:'#e8eef5', padding:'12px 16px',
    borderRadius:'12px', boxShadow:'0 10px 30px rgba(0,0,0,.35)', zIndex:9999
  });
  document.body.appendChild(t);
  setTimeout(()=>{ t.remove(); }, 2200);
}

// Password show/hide
document.querySelectorAll('[data-toggle-password]').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const input = document.getElementById(btn.dataset.target);
    if(!input) return;
    input.type = input.type === 'password' ? 'text' : 'password';
  });
});

// Demo hooks for non-functional forms (front-end only)
document.querySelectorAll('[data-demo-submit]').forEach(form=>{
  form.addEventListener('submit', e=>{
    e.preventDefault();
    import('./app.js').then(m => m.toast('This is a front-end demo.'));
  });
});

// If you want the dashboard summary numbers to animate
export function countUp(el, to, dur=800){
  const start = performance.now();
  const from = 0;
  const step = now=>{
    const p = Math.min(1, (now-start)/dur);
    el.textContent = Math.floor(from + (to-from)*p).toLocaleString();
    if(p<1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
