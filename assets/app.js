(() => {
 const cfg=window.CEPHEUS_CONFIG||{};
 const body=document.body;
 const backdrop=document.querySelector('.drawer-backdrop');
 const openBtn=document.querySelector('.menu-toggle');
 const closeBtn=document.querySelector('.drawer-close');
 const close=()=>body.classList.remove('drawer-open');
 if(openBtn) openBtn.addEventListener('click',()=>body.classList.add('drawer-open'));
 if(closeBtn) closeBtn.addEventListener('click',close);
 if(backdrop) backdrop.addEventListener('click',close);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 document.querySelectorAll('.drawer a').forEach(a=>a.addEventListener('click',close));
 document.querySelectorAll('[data-employee-login]').forEach(a=>a.href=cfg.employeeLoginUrl||'https://cepheuslifesciences.com:2096/');
 const wa=(message='Hello Cepheus Lifesciences, I would like to know more about your products and services.')=>{
   const n=(cfg.whatsappNumber||'').replace(/\D/g,'');
   if(!n||n.includes('XXXXXXXX')){alert('Please configure the official WhatsApp number in assets/config.js before publishing.');return;}
   window.open(`https://wa.me/${n}?text=${encodeURIComponent(message)}`,'_blank','noopener');
 };
 document.querySelectorAll('[data-whatsapp]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();wa(el.dataset.message||undefined)}));
 const email=cfg.contactEmail||'director@cepheuslifesciences.com';
 document.querySelectorAll('[data-contact-form]').forEach(form=>form.addEventListener('submit',e=>{
   e.preventDefault();
   const d=new FormData(form);
   const subject=`Website enquiry from ${d.get('firstName')} ${d.get('lastName')}`;
   const message=`Name: ${d.get('firstName')} ${d.get('lastName')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone')||'Not provided'}\n\nEnquiry:\n${d.get('query')}`;
   window.location.href=`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
   const note=form.querySelector('.form-feedback'); if(note)note.textContent='Your email app should open with the enquiry drafted. Please review and send it.';
 }));
 document.querySelectorAll('[data-phone]').forEach(a=>a.href=`tel:${cfg.phoneDial||'+918012345678'}`);
 document.querySelectorAll('[data-phone-text]').forEach(el=>el.textContent=cfg.phoneDisplay||'+91 80 1234 5678');
 document.querySelectorAll('[data-address]').forEach(el=>el.textContent=cfg.officeAddress||'Kolkata, West Bengal, India');
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
 document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
})();