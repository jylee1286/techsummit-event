const observer=new IntersectionObserver(e=>{e.forEach((t,i)=>{t.isIntersecting&&setTimeout(()=>{t.target.style.opacity='1';t.target.style.transform='scale(1)'},100*i)})},{threshold:.1});
document.querySelectorAll('.speaker-card').forEach(e=>{e.style.opacity='0';e.style.transform='scale(.9)';e.style.transition='all .6s ease';observer.observe(e)});
console.log('%c TechSummit 2026 ','background:#6366F1;color:#fff;padding:8px;font-weight:bold');
