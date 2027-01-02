const M={nieuws:'Nieuws',onderhoud:'Onderhoud en herstellingen',carbon:'Carbon herstel',wielbouw:'Wielbouw',contact:'Contact'};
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
const pillars=()=>`<section class="pillars">
 <div class="box"><h3>Waarom Grijsveloke</h3><ul>
  <li>+15 jaar ervaring op en naast de fiets</li>
  <li>Kennis van modern én vintage</li>
  <li>Geen verkoop, enkel herstel van alle merken</li>
  <li>Geen bandwerk, wél maatwerk</li>
  <li>Eerlijke prijzen — ook voor top-racefietsen zonder woekerprijzen</li>
 </ul></div>
 <div class="box box--muted"><h3>Eerlijk kader (voor wie niet)</h3><ul>
  <li>Station- en schoolfietsen welkom, met eerlijk advies over waarde vs. kostprijs</li>
  <li>Geen snelle inloop- of spoedbalie</li>
  <li>Geen fabrieksgarantie- of terugroepclaims (via merkdealer)</li>
  <li>Geen volledige fietsombouw naar goedkope onderdelen</li>
 </ul></div>
</section>`;
let d;
function show(){
 let p=location.hash.slice(1);if(!M[p])p='nieuws';
 document.querySelector('header').innerHTML=`<div class="wrap header-inner"><a href="#nieuws">${d.logo?`<img src="${e(d.logo)}" alt="Grijsveloke">`:'<b>Grijsveloke</b>'}</a><nav>${Object.keys(M).map(k=>`<a href="#${k}" class="${k==p?'on':''}">${M[k]}</a>`).join('')}</nav></div>`;
 let top='',h=`<h1>${M[p]}</h1>`;
 if(p=='nieuws'){
  top=`<div class="wrap hero-wrap"><section class="hero" ${d.hero?`style="background-image:linear-gradient(transparent 30%,#000a),url('${e(encodeURI(d.hero))}')"`:''}><h1>${e(d.slogan||'Herstel en wielen op maat in Anzegem')}</h1><a class="btn" href="https://wa.me/32456942686">Maak een afspraak</a></section></div>`;
  h=`<h2>Diensten</h2><div class="cards">${card('onderhoud',d.onderhoud_foto)}${card('carbon',(d.carbon_fotos||[])[0])}${card('wielbouw',d.wielbouw_foto)}</div>`+pillars()+h=`<h2>Diensten</h2><div class="cards">${card('onderhoud',d.onderhoud_foto)}${card('carbon',(d.carbon_fotos||[])[0])}${card('wielbouw',d.wielbouw_foto)}</div>`+pillars()+reviews()+`<h2>Nieuws</h2><div class="snapwidget-embed" data-widget-id="${e(d.snapwidget_id||'e5c5133c-2c81-43e9-979a-528059bd9427')}" style="aspect-ratio:765/510;padding-bottom:22px"></div>`;`<h2>Nieuws</h2><div class="snapwidget-embed" data-widget-id="${e(d.snapwidget_id||'e5c5133c-2c81-43e9-979a-528059bd9427')}" style="aspect-ratio:765/510;padding-bottom:22px"></div>`;
 }
 if(p=='onderhoud'){
  const oh=Array.isArray(d.onderhoud_fotos)&&d.onderhoud_fotos.length?d.onderhoud_fotos:(d.onderhoud_foto?[d.onderhoud_foto]:[]);
  h+=gallery(oh,'g-onderhoud')+txt(d.onderhoud)+'<table><tr><th>ONDERHOUD</th><th>MEDIUM</th><th>GROOT</th></tr>'+(d.tabel||[]).map(r=>`<tr><td>${e(r.taak)}</td><td>${r.medium?'✓':''}</td><td>✓</td></tr>`).join('')+'</table>';
 }
 if(p=='carbon')h+=gallery(d.carbon_fotos,'g-carbon')+txt(d.carbon)+form('Carbon herstel',true);
 if(p=='wielbouw'){let c;h+=fotos(d.wielbouw_foto?[d.wielbouw_foto]:[])+txt(d.wielbouw)+(d.wielen||[]).map(w=>(c!=w.categorie?`<h2>${e(c=w.categorie)}</h2>`:'')+`<article><h3>${e(w.naam)}</h3>${fotos(w.fotos)}${txt(w.tekst)}<p><b>${e(w.prijs)}</b></p></article>`).join('')}
 if(p=='contact')h+=txt(d.contact)+fotos(d.contact_fotos)+form('',false);
 document.querySelector('main').innerHTML=top+`<div class="wrap w">${h}</div>`;scrollTo(0,0);
 document.querySelectorAll('.gallery-btn').forEach(b=>b.onclick=()=>{const el=document.getElementById(b.dataset.g);if(el)el.scrollBy({left:Number(b.dataset.d)*540,behavior:'smooth'})});
 if(p=='nieuws'){const s=document.createElement('script');s.src='https://snapwidget.com/js/snapwidget-embed.js';document.querySelector('main').append(s)}
}
fetch('content.json',{cache:'no-cache'}).then(r=>r.json()).then(j=>{d=j;onhashchange=show;show()});
