(() => {
  const pages = [
    ['index.html', 'Home'], ['about.html', 'About'], ['technology.html', 'Technology'],
    ['waste2watts.html', 'Waste2Watts'], ['research.html', 'Research'], ['contact.html', 'Contact']
  ];
  const current = location.pathname.split('/').pop() || 'index.html';
  const header = document.querySelector('[data-site-header]');
  if (header) {
    header.innerHTML = `<div class="wrap nav"><a class="brand" href="index.html" aria-label="BioLoop Energy home"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48" focusable="false"><g class="brand-orbit"><circle cx="24" cy="24" r="18.5" fill="none" stroke="currentColor" stroke-width="1.25" stroke-dasharray="78 28" stroke-linecap="round"/><path d="m37 14 1.5 7-7-1.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7.8" cy="27" r="1.6" fill="#6be4c2"/></g><path d="m27 9-11 16h7l-2.5 14L33 20h-7l1-11Z" fill="currentColor"/></svg></span><span>BioLoop Energy<small>Engineering a sustainable energy future</small></span></a><button class="menu-toggle" aria-expanded="false" aria-controls="primary-nav" aria-label="Open navigation">☰</button><nav class="navlinks" id="primary-nav" aria-label="Main navigation">${pages.map(([href,label]) => `<a href="${href}"${current === href ? ' class="active" aria-current="page"' : ''}>${label}</a>`).join('')}</nav><span class="nav-state" aria-label="Design status: concept engineering"><i aria-hidden="true"></i>CONCEPT / ENGINEERING</span><a class="navcta" href="contact.html">Discuss the concept <span aria-hidden="true">↗</span></a></div>`;
    const toggle = header.querySelector('.menu-toggle');
    const nav = header.querySelector('.navlinks');
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      toggle.textContent = open ? '×' : '☰';
    });
  }
  const footer = document.querySelector('[data-site-footer]');
  if (footer) footer.innerHTML = `<div class="wrap"><div class="footer-grid"><div><a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true"><svg viewBox="0 0 48 48" focusable="false"><g class="brand-orbit"><circle cx="24" cy="24" r="18.5" fill="none" stroke="currentColor" stroke-width="1.25" stroke-dasharray="78 28" stroke-linecap="round"/><path d="m37 14 1.5 7-7-1.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="7.8" cy="27" r="1.6" fill="#6be4c2"/></g><path d="m27 9-11 16h7l-2.5 14L33 20h-7l1-11Z" fill="currentColor"/></svg></span><span>BioLoop Energy<small>Engineering a sustainable energy future</small></span></a><p>Applied engineering concepts for recovering value from organic resources.</p></div><div><h4>Explore</h4><div class="footer-links"><a href="about.html">About us</a><a href="technology.html">Our technology</a><a href="waste2watts.html">Waste2Watts</a></div></div><div><h4>Learn</h4><div class="footer-links"><a href="research.html">Research &amp; impact</a><a href="waste2watts.html#assembly">3D assembly</a></div></div><div><h4>Connect</h4><div class="footer-links"><a href="contact.html">Contact</a><span>hello@bioloop.energy (placeholder)</span></div></div></div><div class="footer-bottom"><span>© 2026 BioLoop Energy · Concept engineering &amp; research</span><span>WASTE2WATTS / MODULAR RESOURCE RECOVERY</span></div></div>`;

  const revealTargets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08 });
    revealTargets.forEach(target => observer.observe(target));
  } else revealTargets.forEach(target => target.classList.add('visible'));

  const form = document.querySelector('#inquiry-form');
  if (form) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      const status = form.querySelector('.form-status');
      if (!form.reportValidity()) return;
      status.textContent = 'The form is ready, but this static site has no message service configured. Please use the email link on this page.';
      status.setAttribute('role', 'status');
    });
  }
})();



