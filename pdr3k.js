(() => {
 const section=document.getElementById('calc'), form=document.getElementById('pdr3-estimate');
 if(!form || !section) return;
 const status=document.getElementById('pdr3-status'), count=document.getElementById('pdr3-count');
 const progress=document.getElementById('calc-progress'), draft=document.getElementById('pdr3-draft'), copy=document.getElementById('pdr3-copy');
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){if(!motion.matches)section.classList.add('calc-in');observer.disconnect();}
  },{rootMargin:'0px 0px -15% 0px'});observer.observe(section);
 }
 const render=()=>{
  const answers=new FormData(form), n=[...answers].length, complete=n===3;
  count.textContent=n+' / 3';progress.style.width=n/3*100+'%';
  section.classList.toggle('pdr3-ready',complete);
  draft.hidden=copy.hidden=!complete;
  status.textContent=complete?'Черновик готов. Скопируйте его, откройте Telegram и приложите фото.':'Ответьте на три вопроса, чтобы подготовить черновик.';
  draft.value=complete?['Здравствуйте! Хотел(а) бы узнать цену удаления вмятины.',
    'Деталь: '+answers.get('part'),'Размер: '+answers.get('size'),
    'Сколы или трещины краски: '+answers.get('paint')+'.','Могу прислать фотографии.'].join('\n'):'';
 };
 form.addEventListener('change',render);
 form.addEventListener('submit',event=>event.preventDefault());
 form.addEventListener('reset',()=>requestAnimationFrame(render));
 copy.addEventListener('click',async()=>{
   try{await navigator.clipboard.writeText(draft.value);status.textContent='Текст скопирован.';}
   catch{draft.focus();draft.select();status.textContent='Скопируйте выделенный текст вручную.';}
 });
 render();
})();
