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
  const prompt = (item.detail || '').trim();
  const description = (item.description || '').trim();
  const galleryItems = [
    { src: item.gallery_portrait_1, kind: 'portrait', alt: '메인 세로 프로필 이미지 1' },
    { src: item.gallery_portrait_2, kind: 'portrait', alt: '메인 세로 프로필 이미지 2' },
    { src: item.gallery_portrait_3, kind: 'portrait', alt: '메인 세로 프로필 이미지 3' },
    { src: item.gallery_portrait_4 || item.gallery_extra_1, kind: 'portrait', alt: '메인 세로 프로필 이미지 4' },
    { src: item.gallery_portrait_5 || item.gallery_extra_2, kind: 'portrait', alt: '메인 세로 프로필 이미지 5' },
    { src: item.gallery_portrait_6 || item.gallery_extra_3, kind: 'portrait', alt: '메인 세로 프로필 이미지 6' },
    { src: item.gallery_portrait_7 || item.gallery_extra_4, kind: 'portrait', alt: '메인 세로 프로필 이미지 7' },
    { src: item.gallery_portrait_8 || item.gallery_extra_5, kind: 'portrait', alt: '메인 세로 프로필 이미지 8' },
    { src: item.gallery_portrait_9, kind: 'portrait', alt: '메인 세로 프로필 이미지 9' },
    { src: item.gallery_portrait_10, kind: 'portrait', alt: '메인 세로 프로필 이미지 10' },
    { src: item.gallery_landscape_1, kind: 'landscape', alt: '메인 가로 프로필 이미지 1' },
    { src: item.gallery_landscape_2, kind: 'landscape', alt: '메인 가로 프로필 이미지 2' },
    { src: item.gallery_landscape_3, kind: 'landscape', alt: '메인 가로 프로필 이미지 3' },
    { src: item.gallery_landscape_4, kind: 'landscape', alt: '메인 가로 프로필 이미지 4' },
    { src: item.gallery_landscape_5, kind: 'landscape', alt: '메인 가로 프로필 이미지 5' },
    { src: item.gallery_landscape_6, kind: 'landscape', alt: '메인 가로 프로필 이미지 6' },
    { src: item.gallery_landscape_7, kind: 'landscape', alt: '메인 가로 프로필 이미지 7' },
    { src: item.gallery_landscape_8, kind: 'landscape', alt: '메인 가로 프로필 이미지 8' },
    { src: item.gallery_landscape_9, kind: 'landscape', alt: '메인 가로 프로필 이미지 9' },
    { src: item.gallery_landscape_10, kind: 'landscape', alt: '메인 가로 프로필 이미지 10' }
  ].filter(image => image.src);
  const portraitItems = galleryItems.filter(image => image.kind === 'portrait');
  const landscapeItems = galleryItems.filter(image => image.kind === 'landscape');
  const renderGalleryRow = (items, kind, label) => items.length
    ? '<div class="main-gallery-row ' + kind + '"><span class="main-gallery-row-label">' + label + '</span><div class="main-gallery-viewport"><div class="main-gallery-track">' +
      items.map(image => '<figure class="main-gallery-item ' + image.kind + '">' + imageHTML(image.src, image.alt, 'main-gallery-image') + '</figure>').join('') +
      '</div></div>' +
      (kind === 'landscape-row' && items.length > 1 ? '<div class="main-gallery-controls main-gallery-landscape-controls"><button type="button" class="main-gallery-landscape-prev" aria-label="가로 사진 이전">‹</button><button type="button" class="main-gallery-landscape-next" aria-label="가로 사진 다음">›</button></div>' : '') +
      '</div>'
    : '';
  const galleryHTML = galleryItems.length
    ? '<section class="main-character-gallery"><div class="main-gallery-top"><div class="gallery-heading"><span>✧</span><h4>GALLERY</h4></div>' +
      (galleryItems.length > 1 ? '<div class="main-gallery-controls"><button type="button" class="main-gallery-prev" aria-label="이전 그림">‹</button><button type="button" class="main-gallery-next" aria-label="다음 그림">›</button></div>' : '') +
      '</div>' + renderGalleryRow(portraitItems, 'portrait-row', 'PORTRAIT') + renderGalleryRow(landscapeItems, 'landscape-row', 'LANDSCAPE') + '</section>'
    : '';
  root.innerHTML = '<article class="main-feature">' +
    '<div class="main-feature-banner">' + imageHTML(item.banner_image, '', 'feature-banner-image') +
      '<span class="feature-index">NO. 01</span><span class="feature-watermark">CIEL</span></div>' +
    '<div class="main-feature-body">' +
      '<div class="main-portrait-wrap">' + (imageHTML(item.profile_image, item.name, 'main-portrait') || '<div class="image-placeholder">YOUR<br>CHARACTER</div>') + '</div>' +
      '<div class="main-feature-copy"><p class="feature-label main-character-tag">MAIN CHARACTER</p>' +
      '<section class="character-description-panel"><div class="profile-panel-heading"><span class="profile-panel-icon">✦</span><div><span class="profile-panel-en">CIEL’S PROFILE</span><h4>PROFILE</h4></div></div>' +
      '<dl class="profile-facts">' +
        '<div><dt>NAME</dt><dd>' + escapeHTML(item.name || '—') + '</dd></div>' +
        '<div><dt>AGE</dt><dd>' + escapeHTML(item.age || '—') + '</dd></div>' +
        '<div><dt>AI</dt><dd>' + escapeHTML(item.ai || '—') + '</dd></div>' +
        '<div class="profile-platform-row"><dt>PLATFORM</dt><dd><div class="platform-icon-list">' +
          '<a class="platform-icon-link platform-zeta" href="https://zeta-ai.io/@Blue_Ciels?share_id=x7syt04j" target="_blank" rel="noopener noreferrer" aria-label="제타" title="제타"><span>Z</span></a>' +
          '<a class="platform-icon-link platform-lity" href="https://litychat.com/share/user/397eb275-00ff-45bb-bf3a-d7f101dbcf3a" target="_blank" rel="noopener noreferrer" aria-label="리핀" title="리핀"><span>L</span></a>' +
          '<a class="platform-icon-link platform-tikita" href="https://tikita.ai/ko/creator/AE2BVE" target="_blank" rel="noopener noreferrer" aria-label="티키타" title="티키타"><span>T</span></a>' +
          '<a class="platform-icon-link platform-nuaroom" href="https://www.nuaroom.io/creators/419322ac-b71f-46c5-be9a-1bc16a43dbdb" target="_blank" rel="noopener noreferrer" aria-label="누아룸" title="누아룸"><span>N</span></a>' +
        '</div></dd></div>' +
      '</dl>' +
      '<div class="character-description-text">' + (description ? escapeHTML(description) : '<span class="profile-empty">아래 설명란에 자유롭게 소개를 작성해 주세요.</span>') + '</div></section>' +
      '<section class="prompt-disclosure"><button class="detail-button prompt-toggle" id="mainPromptToggle" type="button" aria-expanded="false"><span>✧</span> 프롬프트 보기 <b>＋</b></button>' +
      '<div class="prompt-content" id="mainPromptContent" hidden><div class="profile-panel-heading"><span class="profile-panel-icon">⌘</span><div><span class="profile-panel-en">COPY-READY TEXT</span><h4>캐릭터 프롬프트</h4></div></div>' +
      '<div class="prompt-display" id="mainPromptText">' + (prompt ? escapeHTML(prompt) : '<span class="profile-empty">관리자 페이지에서 캐릭터 프롬프트를 입력해 주세요.</span>') + '</div>' +
      '<div class="prompt-actions"><button class="prompt-copy-button" id="mainPromptCopy" type="button" ' + (prompt ? '' : 'disabled') + '><span>▣</span> 프롬프트 복사</button><span class="prompt-copy-note" id="mainPromptCopyNote">클릭하면 전체 프롬프트가 복사됩니다.</span></div></div></section>' +
      '<a class="main-luv3r-link" href="https://blue_ciels.luv3r.me/" target="_blank" rel="noopener noreferrer" aria-label="러버미 바로가기" title="러버미"><span class="main-luv3r-icon">♥</span><span class="main-luv3r-label">러버미</span><span class="main-luv3r-arrow">↗</span></a>' +
      '</div></div>' + galleryHTML + '</article>';
  const galleryViewports = $('.main-gallery-viewport');
  const portraitViewport = $('.portrait-row .main-gallery-viewport');
  const landscapeViewport = $('.landscape-row .main-gallery-viewport');
  const galleryStep = viewport => viewport?.clientWidth || 0;
  $('.main-gallery-prev')?.addEventListener('click', () => portraitViewport?.scrollBy({ left: -galleryStep(portraitViewport), behavior: 'smooth' }));
  $('.main-gallery-next')?.addEventListener('click', () => portraitViewport?.scrollBy({ left: galleryStep(portraitViewport), behavior: 'smooth' }));
  $('.main-gallery-landscape-prev')?.addEventListener('click', () => landscapeViewport?.scrollBy({ left: -galleryStep(landscapeViewport), behavior: 'smooth' }));
  $('.main-gallery-landscape-next')?.addEventListener('click', () => landscapeViewport?.scrollBy({ left: galleryStep(landscapeViewport), behavior: 'smooth' }));
  const promptToggle = $('#mainPromptToggle');
  const promptContent = $('#mainPromptContent');
  promptToggle?.addEventListener('click', () => {
    const expanded = promptToggle.getAttribute('aria-expanded') === 'true';
    promptToggle.setAttribute('aria-expanded', String(!expanded));
    promptToggle.querySelector('b').textContent = expanded ? '＋' : '−';
    promptToggle.innerHTML = '<span>✧</span> 프롬프트 ' + (expanded ? '보기' : '접기') + ' <b>' + (expanded ? '＋' : '−') + '</b>';
    promptContent.hidden = expanded;
  });
  $('#mainPromptCopy')?.addEventListener('click', async () => {
    if (!prompt) return;
    const button = $('#mainPromptCopy');
    try {
      await navigator.clipboard.writeText(prompt);
    } catch (error) {
      const helper = document.createElement('textarea');
      helper.value = prompt;
      helper.style.position = 'fixed';
      helper.style.opacity = '0';
      document.body.appendChild(helper);
      helper.select();
      document.execCommand('copy');
      helper.remove();
    }
    button.innerHTML = '<span>✓</span> 복사 완료';
    $('#mainPromptCopyNote').textContent = '프롬프트 전체를 복사했어요.';
  });
}
function renderOfficial(item = {}) {
  const root = $('#officialContent');
  const galleryItems = [
    { src: item.gallery_portrait_1, kind: 'portrait', alt: '정실 갤러리 세로 사진 1' },
    { src: item.gallery_portrait_2, kind: 'portrait', alt: '정실 갤러리 세로 사진 2' },
    { src: item.gallery_portrait_3, kind: 'portrait', alt: '정실 갤러리 세로 사진 3' },
    { src: item.gallery_landscape_1, kind: 'landscape', alt: '정실 갤러리 가로 사진 1' },
    { src: item.gallery_landscape_2, kind: 'landscape', alt: '정실 갤러리 가로 사진 2' },
    { src: item.gallery_extra_1, kind: 'portrait', alt: '정실 갤러리 추가 사진 1' },
    { src: item.gallery_extra_2, kind: 'portrait', alt: '정실 갤러리 추가 사진 2' },
    { src: item.gallery_extra_3, kind: 'portrait', alt: '정실 갤러리 추가 사진 3' }
  ].filter(image => image.src);
  const galleryHTML = galleryItems.length
    ? '<section class="official-gallery"><div class="official-gallery-top"><div class="gallery-heading"><span>✧</span><h4>GALLERY</h4></div>' +
      (galleryItems.length > 1 ? '<div class="official-gallery-controls"><button type="button" class="official-gallery-prev" aria-label="이전 그림">‹</button><button type="button" class="official-gallery-next" aria-label="다음 그림">›</button></div>' : '') +
      '</div><div class="official-gallery-viewport"><div class="official-gallery-grid">' +
      galleryItems.map(image => '<figure class="official-gallery-item ' + image.kind + '">' + imageHTML(image.src, image.alt, 'official-gallery-image') + '</figure>').join('') +
      '</div></div></section>'
    : '';
  root.innerHTML = '<article class="official-card">' +
    '<div class="official-banner">' + imageHTML(item.banner_image, '', 'official-banner-image') + '<span>MY ONE AND ONLY</span></div>' +
    '<div class="official-body">' + (imageHTML(item.profile_image, item.name, 'official-portrait') || '<div class="image-placeholder official-placeholder">MY<br>OFFICIAL</div>') +
    '<div class="official-copy"><p class="feature-label">' + escapeHTML(item.label || 'MY OFFICIAL') + '</p><h3>' + escapeHTML(item.name || 'My Official') + '</h3>' +
    '<p>' + escapeHTML(item.description || '관리자 페이지에서 정실 캐릭터를 소개해 주세요.') + '</p>' +
    (item.detail ? '<button class="detail-button" id="officialDetailButton">MORE ABOUT ↗</button>' : '') +
    '</div></div>' + galleryHTML + '</article>';
  $('#officialDetailButton')?.addEventListener('click', () => openDetail(item, 'MY OFFICIAL'));
  const galleryViewport = $('.official-gallery-viewport');
  const galleryTrack = $('.official-gallery-grid');
  const galleryStep = () => {
    const firstItem = galleryTrack?.querySelector('.official-gallery-item');
    return firstItem ? firstItem.getBoundingClientRect().width + 18 : galleryViewport?.clientWidth || 0;
  };
  $('.official-gallery-prev')?.addEventListener('click', () => galleryViewport?.scrollBy({ left: -galleryStep(), behavior: 'smooth' }));
  $('.official-gallery-next')?.addEventListener('click', () => galleryViewport?.scrollBy({ left: galleryStep(), behavior: 'smooth' }));
}
function renderFavorites(items = []) {
  const root = $('#favoritesContent');
  root.innerHTML = items.length ? items.map((item, index) =>
    '<article class="favorite-card" data-favorite="' + index + '">' +
      '<div class="favorite-image-wrap">' + (imageHTML(item.profile_image || item.image, item.name, 'favorite-image') || '<div class="image-placeholder">FAVORITE</div>') +
      '<span class="favorite-number">0' + (index + 1) + '</span></div>' +
      '<div class="favorite-copy"><p class="feature-label">' + escapeHTML(item.label || 'MY FAVORITE') + '</p><h3>' + escapeHTML(item.name || 'Favorite Character') + '</h3>' +
      '<dl class="favorite-facts">' +
        '<div><dt>이름</dt><dd>' + escapeHTML(item.name || '—') + '</dd></div>' +
        '<div><dt>플랫폼</dt><dd>' + escapeHTML(item.platform || '—') + '</dd></div>' +
        '<div><dt>컨셉</dt><dd>' + escapeHTML(item.concept || '—') + '</dd></div>' +
      '</dl>' +
      (item.description ? '<p class="favorite-intro">' + escapeHTML(item.description) + '</p>' : '') +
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
      '<div class="collab-image-wrap">' +
        '<div class="collab-carousel" aria-label="합작 이미지 슬라이드">' +
          '<div class="collab-track">' +
            '<div class="collab-slide">' + (imageHTML(item.banner_image || item.image, item.title, 'collab-image') || '<div class="image-placeholder">COLLABORATION 01</div>') + '</div>' +
            '<div class="collab-slide">' + (imageHTML(item.second_image, item.title, 'collab-image') || '<div class="image-placeholder">COLLABORATION 02</div>') + '</div>' +
          '</div>' +
          '<button class="collab-arrow collab-prev" type="button" aria-label="이전 이미지">‹</button>' +
          '<button class="collab-arrow collab-next" type="button" aria-label="다음 이미지">›</button>' +
          '<div class="collab-dots"><button class="collab-dot is-active" type="button" aria-label="첫 번째 이미지"></button><button class="collab-dot" type="button" aria-label="두 번째 이미지"></button></div>' +
        '</div><span class="collab-number">0' + (index + 1) + '</span></div>' +
      '<div class="collab-copy"><p class="feature-label">' + escapeHTML(item.date || 'COLLABORATION') + '</p><h3>' + escapeHTML(item.title || 'Untitled Collaboration') + '</h3>' +
      '<p>' + escapeHTML(item.description || '') + '</p>' +
      '<div class="collab-links">' +
        (item.link ? '<a class="detail-button link-button" href="' + escapeHTML(item.link) + '" target="_blank" rel="noopener noreferrer">LINK 01 ↗</a>' : '') +
        (item.second_link ? '<a class="detail-button link-button" href="' + escapeHTML(item.second_link) + '" target="_blank" rel="noopener noreferrer">LINK 02 ↗</a>' : '') +
      '</div></div></article>'
  ).join('') : '<p class="empty-note">함께한 합작이 생기면 관리자 페이지에서 목록을 추가해 주세요.</p>';

  root.querySelectorAll('.collab-carousel').forEach(carousel => {
    const track = carousel.querySelector('.collab-track');
    const slides = [...carousel.querySelectorAll('.collab-slide')];
    const dots = [...carousel.querySelectorAll('.collab-dot')];
    const moveTo = index => track.scrollTo({ left: track.clientWidth * index, behavior: 'smooth' });
    carousel.querySelector('.collab-prev').addEventListener('click', () => moveTo(track.scrollLeft > track.clientWidth * 0.5 ? 0 : 1));
    carousel.querySelector('.collab-next').addEventListener('click', () => moveTo(track.scrollLeft < track.clientWidth * 0.5 ? 1 : 0));
    dots.forEach((dot, index) => dot.addEventListener('click', () => moveTo(index)));
    let ticking = false;
    track.addEventListener('scroll', () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const active = track.scrollLeft >= slides[1].offsetLeft - track.clientWidth * .35 ? 1 : 0;
        dots.forEach((dot, index) => dot.classList.toggle('is-active', index === active));
        ticking = false;
      });
    }, { passive: true });
  });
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
    renderFavorites(Array.isArray(data.favorites) ? data.favorites : []);
    renderCollaborations(Array.isArray(data.collaborations) ? data.collaborations : []);
  })
  .catch(error => {
    console.error(error);
    $('#mainCharacterContent').innerHTML = '<p class="empty-note">정보를 불러오지 못했어요. 잠시 후 새로고침해 주세요.</p>';
  });
