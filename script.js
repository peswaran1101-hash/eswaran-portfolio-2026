const m=document.getElementById('menu'),n=document.getElementById('nav');
m.addEventListener('click',()=>n.classList.toggle('open'));
 n.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>n.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();

// Reveal sections and grouped cards as they enter the viewport.
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(!reduceMotion && 'IntersectionObserver' in window){
  document.body.classList.add('reveal-ready');
  const revealTargets=document.querySelectorAll('#about,#skills .wrap,#projects,#restoration,#experience,#contact,.stats');
  revealTargets.forEach(el=>el.classList.add('reveal'));
  document.querySelectorAll('.skill-grid,.project-grid,.restore-projects,.timeline').forEach(el=>el.classList.add('reveal-stagger'));
  const observer=new IntersectionObserver((entries,obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add('is-visible');obs.unobserve(entry.target);}
    });
  },{threshold:0.12,rootMargin:'0px 0px -45px 0px'});
  document.querySelectorAll('.reveal,.reveal-stagger').forEach(el=>observer.observe(el));
}
