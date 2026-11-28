const box=document.querySelector('.lightbox');const boxImg=box?.querySelector('img');const close=box?.querySelector('.close');
function openLight(src,alt=''){if(!box)return;boxImg.src=src;boxImg.alt=alt;box.classList.add('open');document.body.style.overflow='hidden'}
function closeLight(){box?.classList.remove('open');document.body.style.overflow=''}
document.querySelectorAll('[data-lightbox]').forEach(el=>el.addEventListener('click',()=>openLight(el.src,el.alt)));close?.addEventListener('click',closeLight);box?.addEventListener('click',e=>e.target===box&&closeLight());document.addEventListener('keydown',e=>e.key==='Escape'&&closeLight());
