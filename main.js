const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s);
document.documentElement.classList.add('js');
const head=$('header'),nav=$('nav'),menu=$('#menu');
const onScroll=()=>{head.classList.toggle('solid',scrollY>40);$$('.deco').forEach(d=>d.style.translate=`0 ${scrollY*(d.matches('.leaves,.rangoli2')?-.06:.12)}px`)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
const io=new IntersectionObserver(e=>e.forEach(x=>x.isIntersecting&&x.target.classList.add('in')));$$('.reveal').forEach(e=>io.observe(e));
const zoom=$('#zoom');
$$('.card').forEach(c=>{const a=c.querySelector('.arch'),t=c.querySelector('.turn');
const flip=()=>t.textContent=a.classList.toggle('flip')?'See the front':'See the back';
t.onclick=a.onclick=flip;
c.querySelector('.big').onclick=()=>{zoom.querySelector('img').src=c.querySelector(a.classList.contains('flip')?'.back':'.front').src;zoom.showModal()}});
zoom.querySelector('button').onclick=()=>zoom.close();
for(let i=0;i<22;i++){const p=document.createElement('i');p.className='petal';p.style.cssText=`left:${Math.random()*100}%;animation-duration:${9+Math.random()*9}s;animation-delay:-${Math.random()*15}s`;document.body.append(p)}
const form=$('#order');if(form)form.onsubmit=e=>{e.preventDefault();const body=[...new FormData(form)].map(([k,v])=>k+': '+v).join('\n\n');location.href='mailto:harshadesigns.26@gmail.com?subject='+encodeURIComponent('Blouse order')+'&body='+encodeURIComponent(body)};