

document.addEventListener('DOMContentLoaded', function(){
 
  const btn = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  btn && btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    mobileNav.classList.toggle('open');
    mobileNav.setAttribute('aria-hidden', String(expanded));
  });

 
  document.querySelectorAll('.mobile-nav a').forEach(a => a.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
    mobileNav.setAttribute('aria-hidden', 'true');
  }));


  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();
});