document.querySelector('.hamb')?.addEventListener('click',()=>{const m=document.querySelector('.links');m.classList.toggle('open');document.querySelector('.hamb').setAttribute('aria-expanded',String(m.classList.contains('open')))});document.querySelector('.chat')?.addEventListener('click',()=>document.querySelector('.chatbox').classList.toggle('open'));
(()=>{const c=document.querySelector('#home-carousel');if(!c)return;const slides=[['/assets/hero-vet.png','No fixed hours<br>or commitments'],['/assets/vet-dog.png','Be your own boss<br>in any free time'],['/assets/vet.jpg','Earn money<br>in any free time']];let i=0;const dots=[...c.querySelectorAll('.carousel-dots button')];function show(n){i=(n+slides.length)%slides.length;c.style.backgroundImage=`url('${slides[i][0]}')`;c.querySelector('h1').innerHTML=slides[i][1];dots.forEach((d,j)=>d.classList.toggle('active',i===j))}c.querySelector('.prev').addEventListener('click',()=>show(i-1));c.querySelector('.next').addEventListener('click',()=>show(i+1));dots.forEach((d,j)=>d.addEventListener('click',()=>show(j)))})();

// Uses the same Web3Forms submission workflow as KwikVet.
// Supply the EXISTING KwikVet Web3Forms access key in web3forms-config.js.
const contactForm=document.querySelector('#partner-contact-form');
if(contactForm){contactForm.addEventListener('submit',async event=>{
 event.preventDefault();const form=event.currentTarget;const status=form.querySelector('.status');const btn=form.querySelector('[type="submit"]');
 const key=window.KWIKVET_WEB3FORMS_ACCESS_KEY;
 if(!key||key==='PASTE_EXISTING_KWIKVET_WEB3FORMS_KEY'){status.textContent='Contact form is temporarily unavailable. Please email partners@kwikvet.com.';alert(status.textContent);return;}
 btn.disabled=true;status.textContent='Sending your message...';
 try{const payload=new FormData(form);payload.set('access_key',key);payload.set('subject','KwikVetPro website inquiry');payload.set('from_name','KwikVetPro Website');
 const response=await fetch('https://api.web3forms.com/submit',{method:'POST',body:payload,headers:{Accept:'application/json'}});
 const result=await response.json();
 if(!response.ok||!result.success)throw Error(result.message||'Submission rejected');
 status.textContent='Thank you! Your message has been sent successfully.';form.reset();alert(status.textContent);
 }catch(error){status.textContent='Your message could not be sent. Please try again or email partners@kwikvet.com.';alert(status.textContent);}
 finally{btn.disabled=false;}
});}
