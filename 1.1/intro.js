/* Animación de entrada: solo la primera vez en cada visita. */
try{if(sessionStorage.getItem('hk11-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('ya-visto');else sessionStorage.setItem('hk-intro','1');}catch(e){}
try{var t=localStorage.getItem('hk11-tema');if(t)document.documentElement.setAttribute('data-tema',t);}catch(e){}
