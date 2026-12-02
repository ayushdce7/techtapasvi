/* ---------- Lead popup (plain JS — independent of Bootstrap) ---------- */
const popup = document.getElementById('leadPopup');
let leadSubmitted = false, exitShown = false;
const popupOpen = () => popup.classList.contains('open');
function openPopup(){
  if (popupOpen()) return;
  popup.classList.add('open'); popup.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}
function closePopup(){
  popup.classList.remove('open'); popup.setAttribute('aria-hidden','true');
  document.body.style.overflow = '';
}
document.getElementById('leadClose').addEventListener('click', closePopup);
popup.addEventListener('click', e => { if (e.target === popup) closePopup(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closePopup(); });

// 1) on page load
// setTimeout(openPopup, 1000);

// 2) on closing the page
function triggerExit(){
  if (exitShown || leadSubmitted || popupOpen()) return;
  exitShown = true; openPopup();
}
document.documentElement.addEventListener('mouseleave', e => { if (e.clientY <= 0) triggerExit(); });
document.addEventListener('mouseout', e => { if (!e.relatedTarget && e.clientY <= 0) triggerExit(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') triggerExit(); });
window.addEventListener('beforeunload', e => {
  if (!leadSubmitted){ triggerExit();  e.returnValue = ''; }
});

/* ---------- Form handling (all forms → Sheet; email OR phone required) ---------- */
function bindForm(form, onSuccess){
  const err = form.querySelector('.form-error');
  form.addEventListener('submit', async e => {
    e.preventDefault();
    err.textContent = '';
    if (!form.checkValidity()){ form.reportValidity(); return; }
    const data = Object.fromEntries(new FormData(form).entries());
    data.name = (data.name || '').trim();
    data.email = (data.email || '').trim();
    data.phone = (data.phone || '').trim();
    if (!data.email && !data.phone){
      err.textContent = 'Please enter your email or your phone number (at least one) so we can contact you.';
      return;
    }
    if (data.phone && data.phone.replace(/\D/g,'').length < 7){
      err.textContent = 'Please enter a valid phone number.';
      return;
    }
    data.form = form.dataset.formName;
    const btn = form.querySelector('button[type=submit]');
    const label = btn.textContent; btn.disabled = true; btn.textContent = 'Sending…';
    await sendToSheet(data);
    leadSubmitted = true;
    btn.disabled = false; btn.textContent = label;
    form.reset();
    onSuccess();
  });
}

bindForm(document.getElementById('leadForm'), () => {
  document.getElementById('leadFormWrap').style.display = 'none';
  document.getElementById('leadThanks').style.display = 'block';
  setTimeout(closePopup, 3000);
});
bindForm(document.getElementById('mainContactForm'), () => {
  document.getElementById('formStatus').style.display = 'block';
});

flushQueue();