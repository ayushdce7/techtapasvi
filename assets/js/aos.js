/* ---------- Animations (never block the page if AOS fails to load) ---------- */
try { if (window.AOS) AOS.init({ duration:700, once:true, offset:80 }); else document.documentElement.classList.add('no-aos'); }
catch(e){ document.documentElement.classList.add('no-aos'); }