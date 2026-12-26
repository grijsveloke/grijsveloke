const M={nieuws:'Nieuws',onderhoud:'Onderhoud en herstellingen',carbon:'Carbon herstel',wielbouw:'Wielbouw',contact:'Contact'};
const e=s=>String(s||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const txt=s=>e(s).split(/\n\n+/).map(b=>b.startsWith('## ')?`<h2>${b.slice(3)}</h2>`:b.startsWith('- ')?`<ul>${b.split('\n').map(l=>`<li>${l.slice(2)}</li>`).join('')}</ul>`:`<p>${b.replace(/\n/g,'<br>')}</p>`).join('');
const fotos=a=>`<div class="f">${(a||[]).map(f=>`<img src="${e(f)}" alt="" loading="lazy">`).join('')}</div>`;
const form=(o,files)=>`<form action="https://formsubmit.co/grijsveloke@gmail.com" method="POST" ${files?'enctype="multipart/form-data"':''}><input name="Naam" placeholder="Naam" required><input type="email" name="email" placeholder="E-mail" required><input name="_subject" placeholder="Onderwerp" value="${o}"><textarea name="Bericht" placeholder="Bericht" rows="5" required></textarea>${files?"<label>foto's uploaden (samen max. 10 MB)"+[1,2,3].map(i=>`<input type="file" name="foto${i}" accept="image/*">`).join('')+'</label>':''}<button>Verzenden</button></form>`;
let d;
function show(){
 let p=location.hash.slice(1);if(!M[p])p='nieuws';
 document.querySelector('header').innerHTML=`<a href="#nieuws">${d.logo?`<img src="${e(d.logo)}" alt="Grijsveloke">`:'<b>Grijsveloke</b>'}</a><nav>${Object.keys(M).map(k=>`<a href="#${k}" class="${k==p?'on':''}">${M[k]}</a>`).join('')}</nav>`;
 let h=`<h1>${M[p]}</h1>`;
 if(p=='nieuws')h+=d.behold_id?`<behold-widget feed-id="${e(d.behold_id)}"></behold-widget>`:'<p><a href="https://www.instagram.com/grijsveloke/">Volg Grijsveloke op Instagram</a></p>';
 if(p=='onderhoud')h+=txt(d.onderhoud)+'<table><tr><th>ONDERHOUD</th><th>MEDIUM</th><th>GROOT</th></tr>'+d.tabel.map(r=>`<tr><td>${e(r.taak)}</td><td>${r.medium?'✓':''}</td><td>✓</td></tr>`).join('')+'</table>';
 if(p=='carbon')h+=fotos(d.carbon_fotos)+txt(d.carbon)+form('Carbon herstel',true);
 if(p=='wielbouw'){let c;h+=txt(d.wielbouw)+d.wielen.map(w=>(c!=w.categorie?`<h2>${e(c=w.categorie)}</h2>`:'')+`<article><h3>${e(w.naam)}</h3>${fotos(w.fotos)}${txt(w.tekst)}<p><b>${e(w.prijs)}</b></p></article>`).join('')}
 if(p=='contact')h+=txt(d.contact)+fotos(d.contact_fotos)+form('',false);
 document.querySelector('main').innerHTML=h;scrollTo(0,0);
}
fetch('content.json',{cache:'no-cache'}).then(r=>r.json()).then(j=>{d=j;if(d.behold_id){const s=document.createElement('script');s.type='module';s.src='https://w.behold.so/widget.js';document.head.append(s)}onhashchange=show;show()});
