const M={onderhoud:'Herstellingen & onderhoud',carbon:'Carbon herstelling',wielbouw:'Handgebouwde wielen',contact:'Contact'};
const contactBoven=`<a class="btn" href="https://wa.me/32456942686" target="_blank" rel="noopener">Maak een afspraak via WhatsApp</a><div class="contact-details"><a href="https://wa.me/32456942686">+32 456 94 26 86</a><br><a href="mailto:grijsveloke@gmail.com">grijsveloke@gmail.com</a></div>`;
const e=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const txt=s=>e(s).split(/\n\n+/).map(b=>b.startsWith('## ')?`<h2>${b.slice(3)}</h2>`:b.startsWith('- ')?`<ul>${b.split('\n').map(l=>`<li>${l.slice(2)}</li>`).join('')}</ul>`:`<p>${b.replace(/\n/g,'<br>')}</p>`).join('');
const fotos=a=>`<div class="f">${(a||[]).map(f=>`<img src="${e(f)}" alt="" loading="lazy">`).join('')}</div>`;
const gallery=(a,id)=>{
 const imgs=(a||[]).filter(Boolean);
 if(!imgs.length)return '';
 return `<div class="gallery-wrap"><div class="gallery" id="${id}">${imgs.map(f=>`<img src="${e(f)}" alt="" loading="lazy">`).join('')}</div>${imgs.length>1?`<div class="gallery-nav"><button type="button" class="gallery-btn" data-g="${id}" data-d="-1">← Vorige</button><button type="button" class="gallery-btn" data-g="${id}" data-d="1">Volgende →</button></div>`:''}</div>`;
};
const form=(o,files)=>`<form action="https://formsubmit.co/grijsveloke@gmail.com" method="POST" ${files?'enctype="multipart/form-data"':''}><input name="Naam" placeholder="Naam" required><input type="email" name="email" placeholder="E-mail" required><input name="_subject" placeholder="Onderwerp" value="${o}"><textarea name="Bericht" placeholder="Bericht" rows="5" required></textarea>${files?"<label>foto's uploaden (samen max. 10 MB)"+[1,2,3].map(i=>`<input type="file" name="foto${i}" accept="image/*">`).join('')+'</label>':''}<button>Verzenden</button></form>`;
const card=(k,f)=>`<a class="card" href="#${k}">${f?`<img src="${e(f)}" alt="">`:''}<h3>${M[k]} →</h3></a>`;
const socials=()=>`<div class="socials" aria-label="Sociale media">
 <a href="https://www.instagram.com/grijsveloke/" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3Z"/></svg>
 </a>
 <a href="https://www.facebook.com/profile.php?id=100092536878139" target="_blank" rel="noopener" aria-label="Facebook" title="Facebook">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 9H16V6h-2.5C11.6 6 10.5 7.2 10.5 9.2V11H8.5v3h2v7h3v-7h2.2l.4-3h-2.6V9.4c0-.3.2-.4.5-.4Z"/></svg>
 </a>
</div>`;
let reviewIdx=0;
const renderReview=list=>{
 const i=((reviewIdx%list.length)+list.length)%list.length;
 const r=list[i];
 const meta=[r.naam||'Klant',r.fiets,r.bron].filter(Boolean).join(' · ');
 return `<blockquote class="review"><p>${e(r.tekst)}</p><footer>${e(meta)}</footer></blockquote>${list.length>1?`<div class="review-nav"><button type="button" class="review-btn" data-r="-1" aria-label="Vorige review">←</button><button type="button" class="review-btn" data-r="1" aria-label="Volgende review">→</button><span class="review-count">${i+1} / ${list.length}</span></div>`:''}`;
};
const reviewsBox=()=>{
 const list=Array.isArray(d.reviews)?d.reviews.filter(r=>r&&r.tekst):[];
 const body=list.length?`<div id="review-slider">${renderReview(list)}</div>`:'<p>Nog geen reviews toegevoegd.</p>';
 return `<div class="box"><h3>Wat klanten vinden</h3>${body}</div>`;
};
const pillars=()=>`<section class="pillars">
 <div class="box"><h3>Waarom voor Grijsveloke kiezen</h3><ul>
  <li>Kennis van zowel moderne als vintage fietsen en alles daartussen</li>
  <li>Meer dan 15 jaar (competitie)ervaring zowel op als naast de fiets</li>
  <li>Gebruik van de beste materialen voor de (competitie)fietser</li>
  <li>Geen verkoop van fietsen, volledige focus op het herstellen van fietsen van alle merken</li>
  <li>Geen bandwerk, maar precisie en perfectie staan voorop</li>
  <li>Duidelijke communicatie en eerlijke prijzen</li>
 </ul></div>
 ${reviewsBox()}
</section>`;
const bindReviews=()=>{
 const slider=document.getElementById('review-slider');
 if(!slider)return;
 const list=(d.reviews||[]).filter(r=>r&&r.tekst);
 slider.querySelectorAll('.review-btn').forEach(b=>{
  b.onclick=()=>{
   reviewIdx+=Number(b.dataset.r);
   slider.innerHTML=renderReview(list);
   bindReviews();
  };
 });
};
const onderhoudTabel=()=>{
 const rows=Array.isArray(d.tabel)?d.tabel:[];
 const hMed=d.prijs_medium?`<br><small>${e(d.prijs_medium)}</small>`:'';
 const hGroot=d.prijs_groot?`<br><small>${e(d.prijs_groot)}</small>`:'';
 const prijsRows=d.onderhoud_prijzen?txt(d.onderhoud_prijzen):'';
 const tableHtml=rows.length?`<table><tr><th>ONDERHOUD</th><th>MEDIUM${hMed}</th><th>GROOT${hGroot}</th></tr>${rows.map(r=>`<tr><td>${e(r.taak)}</td><td>${r.medium?'✓':''}</td><td>✓</td></tr>`).join('')}${d.prijs?`<tr><td><b>Richtprijs</b></td><td colspan="2"><b>${e(d.prijs)}</b></td></tr>`:''}</table>`:'';
 return prijsRows+tableHtml;
};
let d;
function show(){
 let p=location.hash.slice(1);
 const isHome=!p||p=='nieuws';
 if(!isHome&&!M[p])p='onderhoud';
 document.querySelector('header').innerHTML=`<div class="wrap header-inner"><a href="#nieuws">${d.logo?`<img src="${e(d.logo)}" alt="Grijsveloke">`:'<b>Grijsveloke</b>'}</a><div class="header-right"><nav>${Object.keys(M).map(k=>`<a href="#${k}" class="${!isHome&&k==p?'on':''}">${M[k]}</a>`).join('')}</nav>${socials()}</div></div>`;
 let h='';
 if(isHome){
  h=`<div class="cards">${card('onderhoud',d.onderhoud_foto)}${card('carbon',(d.carbon_fotos||[])[0])}${card('wielbouw',d.wielbouw_foto)}<a class="card card--cta" href="#contact"><h3>CONTACT<span>Maak een afspraak</span></h3></a></div>`+pillars()+`<div class="snapwidget-embed" data-widget-id="${e(d.snapwidget_id||'e5c5133c-2c81-43e9-979a-528059bd9427')}" style="aspect-ratio:765/510;padding-bottom:22px;margin-top:28px"></div>`;
 }
if(p=='contact'){
  const oh=Array.isArray(d.onderhoud_fotos)&&d.onderhoud_fotos.length?d.onderhoud_fotos:(d.onderhoud_foto?[d.onderhoud_foto]:[]);
  const over=`<section class="about-grijsveloke"><h2>Over Grijsveloke</h2>${txt(d.contact)}${gallery(oh,'g-contact')}</section>`;
  h=`<h1>${M[p]}</h1>`+contactBoven+form('',false)+over;
 }
 if(p=='carbon'){
  h=`<h1>${M[p]}</h1>`+gallery(d.carbon_fotos,'g-carbon')+gallery(d.carbon_fotos_2,'g-carbon-2')+gallery(d.carbon_fotos_3,'g-carbon-3')+txt(d.carbon)+form('Carbon herstel',true);
 }
 if(p=='wielbouw'){let c;h=`<h1>${M[p]}</h1>`+fotos(d.wielbouw_foto?[d.wielbouw_foto]:[])+txt(d.wielbouw)+(d.wielen||[]).map(w=>(c!=w.categorie?`<h2>${e(c=w.categorie)}</h2>`:'')+`<article><h3>${e(w.naam)}</h3>${fotos(w.fotos)}${txt(w.tekst)}<p><b>${e(w.prijs)}</b></p></article>`).join('')}
 if(p=='contact'){
  const cf=Array.isArray(d.contact_fotos)&&d.contact_fotos.length?d.contact_fotos:[];
  const oh=Array.isArray(d.onderhoud_fotos)&&d.onderhoud_fotos.length?d.onderhoud_fotos:(d.onderhoud_foto?[d.onderhoud_foto]:[]);
  const contactFotos=cf.length?cf:oh;
  const over=`<section class="about-grijsveloke"><h2>Over Grijsveloke</h2>${txt(d.contact)}${gallery(contactFotos,'g-contact')}</section>`;
  h=`<h1>${M[p]}</h1>`+contactBoven+form('',false)+over;
 }
 document.querySelector('main').innerHTML=`<div class="wrap w">${h}</div>`;scrollTo(0,0);
 document.querySelectorAll('.gallery-btn').forEach(b=>b.onclick=()=>{const el=document.getElementById(b.dataset.g);if(el)el.scrollBy({left:Number(b.dataset.d)*540,behavior:'smooth'})});
 bindReviews();
 if(isHome){const s=document.createElement('script');s.src='https://snapwidget.com/js/snapwidget-embed.js';document.querySelector('main').append(s)}
}
fetch('content.json',{cache:'no-cache'}).then(r=>r.json()).then(j=>{d=j;onhashchange=show;show()});
