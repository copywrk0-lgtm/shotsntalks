const menu=document.querySelector('.menu'),drawer=document.querySelector('.drawer');
if(menu&&drawer){menu.addEventListener('click',()=>drawer.classList.toggle('open'));drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>drawer.classList.remove('open')))}
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('show')),{threshold:.12});document.querySelectorAll('.reveal,.line-reveal').forEach(e=>io.observe(e));
document.querySelectorAll('[data-parallax]').forEach(el=>window.addEventListener('scroll',()=>{el.style.transform=`translateY(${scrollY*Number(el.dataset.parallax||.05)}px)`},{passive:true}));
