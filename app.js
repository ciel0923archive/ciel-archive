// Content is managed in /admin and stored in data/archive.json.
const BASE_PATH = '/ciel-archive/';
const $ = (selector) => document.querySelector(selector);

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
function assetURL(path) {
  if (!path) return '';
  const value = String(path).trim();
  if (/^(https?:)?\/\//i.test(value) || value.startsWith('data:')) return value;
  if (value.startsWith(BASE_PATH)) return value;
  return BASE_PATH + value.replace(/^\/+/, '');
}
function imageHTML(path, alt, className) {
  return path ? '<img class="' + className + '" src="' + escapeHTML(assetURL(path)) + '" alt="' + escapeHTML(alt || '') + '" loading="lazy">' : '';
}
function openDetail(item, heading) {
  $('#dialogContent').innerHTML =
    '<span class="modal-tag">' + escapeHTML(heading || item.label || '') + '</span>' +
    '<h2>' + escapeHTML(item.name || item.title || '') + '</h2>' +
    imageHTML(item.profile_image || item.image, item.name || item.title, 'detail-image') +
    (item.banner_image ? imageHTML(item.banner_image, '', 'detail-banner') : '') +
    '<div class="detail-copy">' + escapeHTML(item.detail || item.description || '').replace(/\n/g, '<br>') + '</div>' +
    (item.link ? '<p><a class="text-link" href="' + escapeHTML(item.link) + '" target="_blank" rel="noopener">VIEW PROJECT ↗</a></p>' : '');
  $('#characterDialog').showModal();
}
function renderMain(item = {}) {
  const root = $('#mainCharacterContent');
  const savedPrompt = localStorage.getItem('nocturne-main-character-prompt');
  const initialPrompt = savedPrompt !== null ? savedPrompt : (item.detail || '');
  root.innerHTML = '<article class="main-feature">' +
    '<div class="main-feature-banner">' + imageHTML(item.banner_image, '', 'feature-banner-image') +
      '<span class="feature-index">NO. 01</span><span class="feature-watermark">MAIN CHARACTER</span></div>' +
    '<div class="main-feature-body">' +
      '<div class="main-portrait-wrap">' + (imageHTML(item.profile_image, item.name, 'main-portrait') || '<div class="image-placeholder">YOUR<br>CHARACTER</div>') + '</div>' +
      '<div class="main-feature-copy"><p class="feature-label">' + escapeHTML(item.label || 'THE MAIN CHARACTER') + '</p>' +
      '<h3>' + escapeHTML(item.name || 'Main Character') + '</h3>' +
      '<p class="feature-description">' + escapeHTML(item.description || '관리자 페이지에서 메인 캐릭터를 소개해 주세요.') + '</p>' +
      '<div class="prompt-disclosure"><button class="detail-button prompt-toggle" id="mainPromptToggle" type="button" aria-expanded="false">프롬프트 펼치기 ＋</button>' +
      '<div class="prompt-content" id="mainPromptContent" hidden><label class="prompt-field-label" for="mainPromptInput">MAIN CHARACTER PROMPT</label>' +
      '<textarea class="prompt-input" id="mainPromptInput" placeholder="메인 캐릭터 프롬프트를 여기에 입력하세요.\n입력한 내용은 이 브라우저에 자동 저장됩니다.">' + escapeHTML(initialPrompt) + '</textarea>' +
      '<div class="prompt-actions"><button class="prompt-copy-button" id="mainPromptCopy" type="button">프롬프트 복사</button><span class="prompt-save-note" id="mainPromptSaveNote">자동 저장</span></div></div></div>' +
      '</div></div></article>';
  const promptToggle = $('#mainPromptToggle');
  const promptContent = $('#mainPromptContent');
  promptToggle?.addEventListener('click', () => {
    const expanded = promptToggle.getAttribute('aria-expanded') === 'true';
    promptToggle.setAttribute('aria-expanded', String(!expanded));
    promptToggle.textContent = expanded ? '프롬프트 펼치기 ＋' : '프롬프트 접기 −';
    promptContent.hidden = expanded;
  });
  const promptInput = $('#mainPromptInput');
  promptInput?.addEventListener('input', () => {
    localStorage.setItem('nocturne-main-character-prompt', promptInput.value);
    $('#mainPromptSaveNote').textContent = '저장됨';
  });
  $('#mainPromptCopy')?.addEventListener('click', async () => {
    const textToCopy = promptInput?.value || '';
    try {
      await navigator.clipboard.writeText(textToCopy);
    } catch (error) {
      promptInput?.focus();
      promptInput?.select();
      document.execCommand('copy');
    }
    $('#mainPromptCopy').textContent = '복사 완료 ✓';
  });
}
function renderOfficial(item = {}) {
  const root = $('#officialContent');
  root.innerHTML = '<article class="official-card">' +
    '<div class="official-banner">' + imageHTML(item.banner_image, '', 'official-banner-image') + '<span>MY ONE AND ONLY</span></div>' +
    '<div class="official-body">' + (imageHTML(item.profile_image, item.name, 'official-portrait') || '<div class="image-placeholder official-placeholder">MY<br>OFFICIAL</div>') +
    '<div class="official-copy"><p class="feature-label">' + escapeHTML(item.label || 'MY OFFICIAL') + '</p><h3>' + escapeHTML(item.name || 'My Official') + '</h3>' +
    '<p>' + escapeHTML(item.description || '관리자 페이지에서 정실 캐릭터를 소개해 주세요.') + '</p>' +
    (item.detail ? '<button class="detail-button" id="officialDetailButton">MORE ABOUT ↗</button>' : '') +
    '</div></div></article>';
  $('#officialDetailButton')?.addEventListener('click', () => openDetail(item, 'MY OFFICIAL'));
}
function renderFavorites(items = []) {
  const root = $('#favoritesContent');
  root.innerHTML = items.length ? items.map((item, index) =>
    '<article class="favorite-card" data-favorite="' + index + '">' +
      '<div class="favorite-image-wrap">' + (imageHTML(item.profile_image || item.image, item.name, 'favorite-image') || '<div class="image-placeholder">FAVORITE</div>') +
      '<span class="favorite-number">0' + (index + 1) + '</span></div>' +
      '<div class="favorite-copy"><p class="feature-label">' + escapeHTML(item.label || 'MY FAVORITE') + '</p><h3>' + escapeHTML(item.name || 'Favorite Character') + '</h3>' +
      '<p>' + escapeHTML(item.description || '') + '</p>' +
      (item.detail ? '<button class="detail-button">READ MORE ↗</button>' : '') + '</div></article>'
  ).join('') : '<p class="empty-note">관리자 페이지에서 최애 캐릭터 두 명을 등록해 주세요.</p>';
  root.querySelectorAll('.favorite-card').forEach((card, index) => {
    card.addEventListener('click', event => {
      if (event.target.closest('button') || event.target.closest('.favorite-image-wrap')) openDetail(items[index], 'MY FAVORITE');
    });
  });
}
function renderCollaborations(items = []) {
  const root = $('#collaborationsContent');
  root.innerHTML = items.length ? items.map((item, index) =>
    '<article class="collab-card">' +
      '<div class="collab-image-wrap">' + (imageHTML(item.banner_image || item.image, item.title, 'collab-image') || '<div class="image-placeholder">COLLABORATION</div>') +
      '<span class="collab-number">0' + (index + 1) + '</span></div>' +
      '<div class="collab-copy"><p class="feature-label">' + escapeHTML(item.date || 'COLLABORATION') + '</p><h3>' + escapeHTML(item.title || 'Untitled Collaboration') + '</h3>' +
      '<p>' + escapeHTML(item.description || '') + '</p>' +
      (item.link ? '<a class="detail-button link-button" href="' + escapeHTML(item.link) + '" target="_blank" rel="noopener">VIEW PROJECT ↗</a>' : '') +
      '</div></article>'
  ).join('') : '<p class="empty-note">함께한 합작이 생기면 관리자 페이지에서 목록을 추가해 주세요.</p>';
}
$('#dialogClose')?.addEventListener('click', () => $('#characterDialog').close());
$('.dialog-close').addEventListener('click', () => $('#characterDialog').close());
$('#characterDialog').addEventListener('click', event => { if (event.target.id === 'characterDialog') event.target.close(); });
$('.menu-toggle').addEventListener('click', () => $('.nav').classList.toggle('open'));
document.querySelectorAll('.nav a').forEach(link => link.addEventListener('click', () => $('.nav').classList.remove('open')));

fetch(BASE_PATH + 'data/archive.json')
  .then(response => { if (!response.ok) throw new Error('아카이브 데이터를 불러오지 못했어요.'); return response.json(); })
  .then(data => {
    const hero = data.hero || {};
    const heroSection = $('.hero');
    if (hero.title) $('#heroTitle').textContent = hero.title;
    if (hero.description) $('#heroDescription').textContent = hero.description;
    if (hero.background_image) {
      heroSection.style.setProperty('--hero-photo', 'url("' + assetURL(hero.background_image).replace(/"/g, '%22') + '")');
      heroSection.classList.add('has-custom-background');
    }
    renderMain(data.main_character || {});
    renderOfficial(data.official_character || {});
    renderFavorites(Array.isArray(data.favorites) ? data.favorites : []);
    renderCollaborations(Array.isArray(data.collaborations) ? data.collaborations : []);
  })
  .catch(error => {
    console.error(error);
    $('#mainCharacterContent').innerHTML = '<p class="empty-note">정보를 불러오지 못했어요. 잠시 후 새로고침해 주세요.</p>';
  });
