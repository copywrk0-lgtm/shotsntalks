const nav=document.querySelector('.nav');let last=0;window.addEventListener('scroll',()=>{const y=scrollY;if(nav)nav.style.background=y>30?'rgba(16,5,7,.72)':'transparent';last=y},{passive:true});
