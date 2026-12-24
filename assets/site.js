{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ne=document.documentElement.lang==='ne',L=(a,b)=>ne?b:a;
const K=n=>n>=1e6?+(n/1e6).toFixed(2)+'M':n>=1e3?+(n/1e3).toFixed(1)+'K':String(n);
const npr=n=>'NPR '+Math.round(n).toLocaleString('en-IN');

// Motion: sections glide in, bars grow and big numbers count as you reach them.
// Everything is visible without this script, and it is skipped for reduced motion.
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!calm&&'IntersectionObserver'in window){
  const later=[...new Set($$('.head,.earnhead,.glow h2,.meterbox,.rise>li,.gain>li,.flow>div,.chart,.stars>li,.tabs,.dash,.track>li,.cards>.card,.calc>*,.two>.stack,.two>.shot,.two>div>.vids,.receipt,.faq details,.bento>div,.story>div,.jobs>div,.pipe>li,.claims>li,.load>li,.feebar,.price>.stack,.clock>div,.tw,.end .stack,.ways>li'))].filter(e=>e.getBoundingClientRect().top>innerHeight*.92);
  const nums=$$('.huge,.load b,.gain-amt').filter(e=>e.getBoundingClientRect().top>innerHeight);
  const count=e=>{const full=e.textContent,m=full.match(/[\d,.]+/);if(!m)return;const end=+m[0].replace(/,/g,''),dp=(m[0].split('.')[1]||'').length,t0=performance.now();
    const step=now=>{const k=Math.min(1,(now-t0)/1300),v=end*(1-(1-k)**4);e.textContent=k<1?full.replace(m[0],v.toLocaleString('en-IN',{minimumFractionDigits:dp,maximumFractionDigits:dp})):full;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
  later.forEach(e=>{const sib=[...e.parentElement.children].filter(x=>later.includes(x));e.style.setProperty('--d',Math.min(sib.indexOf(e),5)*90+'ms');e.classList.add('rv')});
  let alive=false;const io=new IntersectionObserver(es=>{alive=true;es.forEach(x=>{if(!x.isIntersecting)return;const e=x.target;io.unobserve(e);if(nums.includes(e))count(e);else{e.classList.add('in');setTimeout(()=>{e.classList.remove('rv','in');e.style.removeProperty('--d')},2600)}})},{rootMargin:'0px 0px -7% 0px'});
  [...later,...nums].forEach(e=>io.observe(e));
  // Safety net: if the browser never reports what is on screen, show everything
  setTimeout(()=>{if(!alive)later.forEach(e=>e.classList.remove('rv'))},2500);
}

// Close the phone menu with Escape or an outside tap
const menu=$('.menu');
if(menu){addEventListener('keydown',e=>{if(e.key==='Escape')menu.open=false});addEventListener('click',e=>{if(!menu.contains(e.target))menu.open=false})}

// Home page dashboard switch
const tabs=$$('.tabs button');
if(tabs.length){const pick=k=>{tabs.forEach(b=>b.setAttribute('aria-pressed',b.dataset.d===k));$$('#dashes .dash').forEach(d=>d.hidden=!d.classList.contains(k))};tabs.forEach(b=>b.addEventListener('click',()=>pick(b.dataset.d)));pick('cr')}

// Example screens play like a short video; they stop off screen, on Pause, and for reduced motion
$$('.dash').forEach(d=>{
  const wins=$$('.win',d),nav=$$('.play ol button',d),pp=$('.pp',d);let i=0,on=!matchMedia('(prefers-reduced-motion:reduce)').matches,seen=false,timer;
  const label=()=>{pp.textContent=on?pp.dataset.pause:pp.dataset.play;d.classList.toggle('playing',on&&seen)};
  const show=n=>{i=(n+wins.length)%wins.length;wins.forEach((w,k)=>{w.classList.toggle('show',k===i);w.inert=k!==i});nav.forEach((b,k)=>{b.classList.remove('now');if(k===i){void b.offsetWidth;b.classList.add('now');b.setAttribute('aria-current','step')}else b.removeAttribute('aria-current')});tick()};
  const tick=()=>{clearTimeout(timer);label();if(on&&seen)timer=setTimeout(()=>show(i+1),6000)};
  d.classList.add('slides');pp.hidden=false;
  pp.addEventListener('click',()=>{on=!on;show(i)});nav.forEach((b,k)=>b.addEventListener('click',()=>{on=false;show(k)}));
  new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v!==seen){seen=v;show(i)}},{threshold:.25}).observe(d);show(0);
});

// Clipper earnings slider
const ev=$('#earn-views');
if(ev){const run=()=>{const v=+ev.value;$('#earn-npr').textContent=npr(v*.07);$('#earn-count').textContent=K(v);$('#earn-clips').textContent=Math.ceil(v/100000);ev.style.setProperty('--p',(v-ev.min)/(ev.max-ev.min)*100+'%');$$('.rise li').forEach(l=>l.classList.toggle('lit',v>=+l.dataset.v))};ev.addEventListener('input',run);run();
  // Sweep once to show the slider moves; any touch stops it
  if(!calm){const end=+ev.value;let stop=false;['pointerdown','keydown','focus'].forEach(k=>ev.addEventListener(k,()=>stop=true,{once:true}));
    const s=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;s.disconnect();const t0=performance.now();const f=now=>{if(stop)return;const k=Math.min(1,(now-t0)/2200);ev.value=k<1?+ev.min+(end-ev.min)*(1-(1-k)**3):end;run();if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)},{threshold:.6});s.observe(ev)}
}

// Cost calculator: formulas come straight from the brief
const calc=$('#calc');
if(calc){
  // Accepts 500K, 1.5M, 2 million, 5 lakh, 1 crore or a plain number
  const toNum=x=>{const m=x.toLowerCase().replace(/[, ]/g,'').match(/^(\d*\.?\d+)(k|m|million|lakh|crore)?/);return m?Math.min(1e10,Math.round(m[1]*({k:1e3,m:1e6,million:1e6,lakh:1e5,crore:1e7}[m[2]]||1))):0};
  const v=$('#views'),r=$('#rate'),free=$('#free'),out=k=>$(`[data-o=${k}]`);
  const run=()=>{
    const views=toNum(v.value),rate=Math.max(50,+r.value||0);
    const pay=views/1000*rate,fee=free.checked?0:15000+.1*(Math.max(0,views-500000)/1000*rate),total=pay+fee;
    out('total').textContent=npr(total);out('pay').textContent=npr(pay);out('fee').textContent=npr(fee);
    out('per').textContent=views?'NPR '+(total/views*1000).toLocaleString('en-IN',{maximumFractionDigits:2}):'–';
    out('clips').textContent=Math.ceil(views/6800).toLocaleString('en-IN');
    $('.bar i').style.width=(total?pay/total*100:0)+'%';$('.bar i+i').style.width=(total?fee/total*100:0)+'%';
    $('#ratehint').hidden=!(+r.value<50);
    $$('.presets button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===views));
  };
  v.addEventListener('input',run);v.addEventListener('blur',()=>{const n=toNum(v.value);v.value=n?K(n):''});
  r.addEventListener('input',run);r.addEventListener('blur',()=>{if(+r.value<50)r.value=50;run()});free.addEventListener('change',run);
  $$('.presets button').forEach(b=>b.addEventListener('click',()=>{v.value=K(+b.dataset.v);run()}));
  calc.addEventListener('submit',e=>e.preventDefault());run();
}

// Browse filters
const filt=$('#filters');
if(filt){
  const run=()=>{
    const f=Object.fromEntries(new FormData(filt));let n=0;
    $$('.card').forEach(c=>{const d=c.dataset,ok=(!f.type||d.type===f.type)&&(!f.lang||d.lang.split(',').includes(f.lang))&&(!f.plat||d.plat.split(',').includes(f.plat))&&+d.rate>=+f.rate&&+d.left>=+f.left;c.hidden=!ok;n+=ok});
    $('#n').textContent=n?L(`${n} example ${n===1?'creator':'creators'}`,`${n} उदाहरण क्रिएटर`):L('No creators match. Try fewer filters.','कुनै क्रिएटर मिलेन। फिल्टर घटाएर हेर्नुहोस्।');
  };
  filt.addEventListener('input',run);$('#clear').addEventListener('click',()=>{filt.reset();run()});run();
}

// Sign-up and contact forms. Nothing claims to be sent unless the server accepted it.
const form=$('form.sign');
if(form){
  const want=new URLSearchParams(location.search).get('creator'),pick=$('#wanted');
  if(want&&pick&&[...pick.options].some(o=>o.value===want))pick.value=want;
  form.addEventListener('submit',async e=>{
    e.preventDefault();
    const box=$('.result',form),msg=$('p',box),copy=$('button',box),btn=$('[type=submit]',form),data=new FormData(form);
    const plats=$$('[name=platforms]',form);
    if(plats.length&&!plats.some(p=>p.checked)){plats[0].setCustomValidity(L('Choose at least one platform.','कम्तीमा एउटा प्लेटफर्म छान्नुहोस्।'));plats[0].reportValidity();plats[0].setCustomValidity('');return}
    const obj={form:form.id,lang:ne?'ne':'en'};for(const[k,x]of data)obj[k]=obj[k]?obj[k]+', '+x:x;
    $$('select',form).forEach(s=>obj[s.name]=s.value?s.selectedOptions[0].text:'');
    const show=(t,c)=>{msg.textContent=t;copy.hidden=!c;box.hidden=false;box.focus()};
    copy.onclick=async()=>{const t=Object.entries(obj).map(([k,x])=>k+': '+x).join('\n');try{await navigator.clipboard.writeText(t);copy.textContent=L('Copied','कपी भयो')}catch{msg.textContent=t}};
    const url=form.dataset.endpoint;
    if(!url)return show(L('Nothing was sent. Online sign-up is not switched on yet. You can copy your answers and keep them for when it opens.','केही पठाइएको छैन। अनलाइन दर्ता अझै सुरु भएको छैन। आफ्ना जवाफ कपी गरेर राख्न सक्नुहुन्छ।'),true);
    btn.disabled=true;const was=btn.textContent;btn.textContent=L('Sending…','पठाउँदै…');
    try{const res=await fetch(url,{method:'POST',body:JSON.stringify(obj)}); // sent as plain text: Google Apps Script cannot answer a preflight
      if(!res.ok||(await res.json()).ok!==true)throw 0;
      form.reset();show(L(form.id==='contact'?'Message sent. We will reply on WhatsApp or by email.':'Received. Our team will contact you on WhatsApp or by email.','प्राप्त भयो। हाम्रो टोलीले सम्पर्क गर्नेछ।'),false)}
    catch{show(L('It did not send. Check your connection and try again. Your answers are still here.','पठाउन सकिएन। इन्टरनेट जाँचेर फेरि प्रयास गर्नुहोस्। तपाईंका जवाफ यहीँ छन्।'),true)}
    btn.disabled=false;btn.textContent=was;
  });
}
}
