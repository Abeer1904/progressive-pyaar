// ── Scroll-reveal animations ──
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
}, { threshold: 0.08 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ── Signup form ──
function handleSubmit(e) {
  e.preventDefault();
  document.getElementById('signupForm').style.display = 'none';
  document.getElementById('successMsg').style.display = 'block';
}

// ── Mobile hamburger menu ──
document.getElementById('hamburger').addEventListener('click', () => {
  const nl = document.querySelector('.nav-links');
  const open = nl.style.display === 'flex';
  Object.assign(nl.style, open
    ? { display: 'none' }
    : {
        display: 'flex', flexDirection: 'column',
        position: 'fixed', top: '58px', left: '0', right: '0',
        background: 'rgba(255,255,255,0.98)',
        padding: '1.5rem 2rem', gap: '1.25rem',
        borderBottom: '1px solid rgba(190,25,24,0.18)', zIndex: '99'
      }
  );
});
