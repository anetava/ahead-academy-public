const menu=document.querySelector('#menu-button'),nav=document.querySelector('#mobile-nav');
if(menu&&nav){menu.addEventListener('click',()=>{let open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.hidden=open});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.hidden=true}))}
document.querySelectorAll('[data-print]').forEach(b=>b.addEventListener('click',()=>window.print()));
const sh=document.querySelector('#schoolname'),text=document.querySelector('#poster-school');if(sh&&text){sh.addEventListener('input',()=>{text.textContent=sh.value.trim()||'Informační materiál pro žáky a rodiče'})}
const btn=document.querySelector('#print-poster');if(btn){btn.addEventListener('click',()=>{document.body.classList.add('poster-print');window.print();document.body.classList.remove('poster-print')})}

const currency = new Intl.NumberFormat('cs-CZ', {
  style: 'currency', currency: 'CZK', maximumFractionDigits: 0
});
const aidChoices = document.querySelectorAll('input[name="aid"]');
function updateTuition() {
  const selected = document.querySelector('input[name="aid"]:checked');
  if (!selected) return;
  const tuition = 29900;
  const grant = tuition * Number(selected.value) / 100;
  document.getElementById('tuition-final').textContent = currency.format(tuition - grant);
  document.getElementById('tuition-aid').textContent = currency.format(grant);
}
aidChoices.forEach(option => option.addEventListener('change', updateTuition));
if (aidChoices.length) window.addEventListener('pageshow', updateTuition);
if (menu && nav) {
  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
    nav.hidden = true;
  }
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !nav.hidden) {
      closeMenu();
      menu.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!nav.hidden && !nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });
  window.matchMedia('(min-width: 1041px)').addEventListener('change', closeMenu);
}
