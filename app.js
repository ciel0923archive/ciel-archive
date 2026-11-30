// Character data is managed from /admin and stored in data/characters.json.
let characters = [];
const grid=document.querySelector('#characterGrid');
const search=document.querySelector('#characterSearch');
let activeFilter='all';

function renderCharacters(){
  const q=search.value.trim().toLowerCase();
  const filtered=characters.filter(c=>(activeFilter==='all'||c.category===activeFilter)&&`${c.name} ${c.label} ${c.description}`.toLowerCase().includes(q));
  grid.innerHTML=filtered.map(c=>{
    const i=characters.indexOf(c);
    return `<article class="character-card" data-index="${i}">
      <div class="character-cover">${c.image?'<img src="'+c.image.replace(/"/g,'&quot;')+'" alt="">':''}<span class="number">0${i+1}</span></div>
      <div class="character-info"><small>${escapeHTML(c.label)}</small><h3>${escapeHTML(c.name)}</h3><p>${escapeHTML(c.description)}</p></div>
    </article>`;
  }).join('')||'<p class="intro-small">검색 결과가 없습니다.</p>';
  grid.querySelectorAll('.character-card').forEach(card=>card.addEventListener('click',()=>openCharacter(Number(card.dataset.index))));
}
function escapeHTML(value){
  return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
function openCharacter(i){
  const c=characters[i];
  document.querySelector('#dialogContent').innerHTML=`<span class="modal-tag">${escapeHTML(c.label)}</span><h2>${escapeHTML(c.name)}</h2>${c.image?`<img src="${escapeHTML(c.image)}" alt="" style="width:100%;max-height:320px;object-fit:cover;margin:12px 0 20px">`:''}<p>${escapeHTML(c.detail).replace(/\n/g,'<br>')}</p>`;
  document.querySelector('#characterDialog').showModal();
}
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{
  document.querySelector('.filter.active')?.classList.remove('active');
  b.classList.add('active');activeFilter=b.dataset.filter;renderCharacters();
}));
search.addEventListener('input',renderCharacters);
document.querySelector('.dialog-close').addEventListener('click',()=>document.querySelector('#characterDialog').close());
document.querySelector('#characterDialog').addEventListener('click',e=>{if(e.target.id==='characterDialog')e.target.close()});
document.querySelector('.menu-toggle').addEventListener('click',()=>document.querySelector('.nav').classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.nav').classList.remove('open')));
fetch('data/characters.json').then(r=>{if(!r.ok)throw new Error('캐릭터 데이터를 불러오지 못했어요.');return r.json()})
.then(data=>{characters=Array.isArray(data.characters)?data.characters:[];renderCharacters()})
.catch(err=>{console.error(err);grid.innerHTML='<p class="intro-small">캐릭터 정보를 불러오지 못했어요. 잠시 후 새로고침해 주세요.</p>'});
