(()=>{'use strict';
const openBtn=document.getElementById('navToggle'), nav=document.getElementById('navLinks');
if(openBtn&&nav){openBtn.addEventListener('click',()=>{const opened=nav.classList.toggle('open');openBtn.setAttribute('aria-expanded',String(opened));});}
const gate=document.getElementById('ageGate');
if(gate){const allowed=sessionStorage.getItem('adult-guide-confirmed')==='yes';if(!allowed){gate.classList.add('open');document.body.style.overflow='hidden';}document.getElementById('ageYes')?.addEventListener('click',()=>{sessionStorage.setItem('adult-guide-confirmed','yes');gate.classList.remove('open');document.body.style.overflow='';});document.getElementById('ageNo')?.addEventListener('click',()=>{document.querySelector('.agecard')?.classList.add('denied');});}
const chooser=document.getElementById('purposeSelect'), output=document.getElementById('purposeResults');
if(chooser&&output){const destinations={all:['恋活','婚活','気軽な交流','安全対策'],love:['恋活','安全対策'],marriage:['婚活','安全対策'],social:['気軽な交流','安全対策']};const render=()=>{const values=destinations[chooser.value]||destinations.all;document.querySelectorAll('[data-purpose]').forEach(e=>{e.hidden=!values.includes(e.dataset.purpose);});output.textContent='選択した目的に合わせて、関連ガイドを表示しています。サービスの成約や出会いを保証するものではありません。';};chooser.addEventListener('change',render);render();}
})();
