const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const services=[
['Website Development','We design and build responsive websites for shopping, booking and enquiries, from the first layout to a live site on desktop and mobile.'],
['Video Production','We plan and shoot product demos, testimonials and promotions in a studio or on location. Editing includes colour grading, audio mixing, graphics and versions for Instagram, YouTube and your site.'],
['Social Media Management','We plan your content calendar, create posts and publish across Instagram, Facebook and LinkedIn.'],
['Web Applications','We build dashboards, custom tools and integrations around the way your team works.'],
['Digital Marketing','We help people find your business through SEO, paid ads and email campaigns, then track traffic and sales.'],
['Graphic Design','We create logos, visual identities, banners and social graphics that give your brand a consistent look.']]
$('#offer').innerHTML=services.map(([title,desc],i)=>'<details id="service'+i+'" name="service"><summary>'+title+'</summary><p>'+desc+'</p></details>').join('')
$('#ticker').innerHTML=services.map(([title],i)=>'<a href="#service'+i+'">'+title+'</a>').join('').repeat(2)
all('#ticker a').forEach(a=>a.onclick=()=>$(a.hash).open=true)
$('#projects').innerHTML=[['Campus Care','Portfolio/campuscare/','Campus Care'],['Portfolio','Portfolio/','Portfolio'],['Skill Gap','Skill-Gap-Learning-Roadmap-Platform/','Skill Gap'],['Jinwoo System','the-jinwoo-system/','JINWOO']].map(([title,path,type])=>'<a target="_blank" rel="noopener" href="https://kapildantil.github.io/'+path+'"><div class="cover" aria-hidden="true"><b>'+type+'</b></div><div class="caption">'+title+'<u>View live</u></div></a>').join('')
$('#team').innerHTML=['Tanishq|Admin & SEO Manager','Kapil|Web Developer','Jiten|Video Editor','Aasif|Team Director','Urmi|Script Writer','Prisha|Video Editor','Jatin|Project Manager','Zuber|Web Developer'].map((entry,i)=>{const [name,role]=entry.split('|');return '<div>'+(i<5?'<div class="portrait" style="background-position:'+((40+141*i)/647*100)+'% 31.7%"></div>':'')+'<h3>'+name+'</h3><small>'+role+'</small></div>'}).join('')
const plans=[
['Essential','4,500','2–3 social posts per week','Basic website maintenance and updates','Monthly performance report','Email support'],
['Professional','17,000','Daily social media posting','Website maintenance and SEO','One video production per month','Monthly strategy consultation','Priority email and phone support'],
['Premium','20,000','Full social media management and strategy','Website optimization and advanced SEO','Two video productions per month','Ad management for Google, Instagram and Facebook','Weekly strategy calls and a dedicated account manager','24-hour priority support']]
$('#plans').innerHTML=plans.map(([name,price,...list],i)=>'<article><h3>'+name+'</h3><strong>₹'+price+'<small> / month</small></strong><ul>'+list.map(t=>'<li>'+t+'</li>').join('')+'</ul><button class="pill '+(i===1?'':'outline')+'" data-start="'+(i+1)+'">Choose '+name+'</button></article>').join('')
const dialog=$('dialog'), select=$('select')
for(const t of ['A custom project',...plans.map(([name,p])=>name+' — ₹'+p+'/month'),...services.map(s=>s[0])]) select.add(new Option(t,t))
all('[data-start]').forEach(b=>b.onclick=()=>{select.selectedIndex=Number(b.dataset.start);dialog.showModal()})
$('.close').onclick=()=>dialog.close()
$('form').onsubmit=e=>{e.preventDefault();window.open('https://wa.me/919717043692?text='+encodeURIComponent('Hi Blixora Studio! I’d like to discuss '+select.value+'. '+$('textarea').value.trim()),'_blank','noopener')}
const menu=$('#menu'),nav=$('nav')
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target)&&nav.classList.contains('open'))menu.click()})
const links=all('nav a')
function track(){const current=links.filter(a=>$(a.hash).getBoundingClientRect().top<=150).pop();links.forEach(a=>a.classList.toggle('active',current===a))}
addEventListener('scroll',track,{passive:true});track()
const art=$('.visual img');let angle=0,start=null
function rotate(){art.style.transform='rotate('+angle+'deg)'}
$('.spin').onclick=()=>{angle+=240;rotate()}
art.onpointerdown=e=>{art.setPointerCapture(e.pointerId);start=e.clientX;art.style.transition='none'}
art.onpointermove=e=>{if(start!==null){angle+=(e.clientX-start)*.55;start=e.clientX;rotate()}}
art.onlostpointercapture=()=>{start=null;art.style.transition=''}
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 const io=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{if(isIntersecting){target.animate([{opacity:0,transform:'translateY(25px)'},{opacity:1,transform:'none'}],{duration:580,easing:'ease-out'});io.unobserve(target)}}))
 all('.part h2,.grid a,#plans article,.process article,#team').forEach(el=>io.observe(el))
}

// Compact plan comparison on small screens. Desktop keeps all three columns.
const choices=document.createElement('div')
choices.className='plan-switch'
choices.setAttribute('role','group')
choices.setAttribute('aria-label','View monthly plan')
$('#plans').before(choices)
const cards=all('#plans article')
plans.forEach(([name],i)=>{
 const button=document.createElement('button')
 button.textContent=name
 button.onclick=()=>cards.forEach((card,j)=>{
   card.classList.toggle('chosen',i===j)
   choices.children[j].setAttribute('aria-pressed',String(i===j))
 })
 choices.append(button)
})
choices.firstChild.click()
all('#team>div').slice(5).forEach(person=>{
 const initial=document.createElement('div')
 initial.className='initial'
 initial.hidden=true
 initial.setAttribute('aria-hidden','true')
 initial.textContent=person.querySelector('h3').textContent[0]
 person.prepend(initial)
})
document.addEventListener('keydown',event=>{
 if(event.key==='Escape' && nav.classList.contains('open')){menu.click();menu.focus()}
})
