(() => {
 const section=document.getElementById('calc'), form=document.getElementById('pdr3-estimate');
 if(!form || !section) return;
 const status=document.getElementById('pdr3-status'), count=document.getElementById('pdr3-count');
 const progress=document.getElementById('calc-progress'), draft=document.getElementById('pdr3-draft'), copy=document.getElementById('pdr3-copy');
 const result=document.getElementById('pdr3-result-title');
 const fields=[['qty','Количество вмятин'],['size','Размер'],['type','Форма'],['zone','Место'],['metal','Материал']];
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 const links = document.querySelectorAll('.review-slider .review-grid');
 links.forEach(track=>track.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const button=track.parentElement.querySelector(event.key==='ArrowRight'?'.review-next':'.review-prev');
  button?.click();
 }));
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){if(!motion.matches)section.classList.add('calc-in');observer.disconnect();}
  },{rootMargin:'0px 0px -15% 0px'});observer.observe(section);
 }
 const render=()=>{
  const answers=fields.map(([name,label])=>({label,input:form.querySelector('input[name="'+name+'"]:checked')}));
  const n=answers.filter(x=>x.input).length, complete=n===fields.length;
  count.textContent=n+' / 5';progress.style.width=n/5*100+'%';
  section.classList.toggle('pdr3-ready',complete);
  draft.hidden=copy.hidden=!complete;
  result.textContent=complete?'Черновик готов':'Цена по фото';
  status.textContent=complete?'Скопируйте описание, откройте Telegram и приложите фото.':
    (n?'Осталось ответить: '+(5-n)+' из 5.':'Выберите параметры, чтобы подготовить сообщение мастеру.');
  draft.value=complete?['Здравствуйте! Хотел(а) бы узнать цену удаления вмятины.',
    ...answers.map(({label,input})=>label+': '+input.nextElementSibling.textContent),
    'Могу приложить фотографии.'].join('\n'):'';
 };
 form.addEventListener('change',render);
 form.addEventListener('submit',event=>event.preventDefault());
 form.addEventListener('reset',()=>requestAnimationFrame(render));
 copy.addEventListener('click',async()=>{
   try{await navigator.clipboard.writeText(draft.value);status.textContent='Описание скопировано.';}
   catch{draft.focus();draft.select();status.textContent='Скопируйте выделенный текст вручную.';}
 });
 render();
})();
