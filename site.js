document.documentElement.classList.add('js');
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.01,rootMargin:"0px 0px -5% 0px"});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
