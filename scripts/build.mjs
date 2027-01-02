import { pipelineSections } from './pipeline-sections.mjs';
import { createHash } from 'node:crypto';
import { mkdir, writeFile, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { site, projects, skills, experience } from '../content/portfolio.mjs';
import { pipeline, pipelineExperience, pathway } from '../content/game-production-pipeline.mjs';

// 게임 목록과 하단의 다른 게임 링크에는 제작 도구를 포함하지 않습니다.
const detailProjects = [...projects, pipeline];

const root = fileURLToPath(new URL('../', import.meta.url));
const out = resolve(root, 'docs');
const assetVersion = {};
const visitsApi = (process.env.VISITS_API || 'https://mjoon31-visits.mjoon31-website.workers.dev').replace(/\/$/, '');
if (visitsApi && new URL(visitsApi).protocol !== 'https:') throw Error('VISITS_API must use HTTPS');
for (const name of ['portfolio.css', 'production-cycle.js', 'ham-pocha-detail.css', 'game-production-pipeline.css', 'site.css', 'site.js', 'visits.js', 'player.js', 'ham-pocha.css', 'ham-pocha.js']) assetVersion[name] = createHash('sha256').update(await readFile(resolve(out, 'assets', name))).digest('hex').slice(0,12);
const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lines = value => e(value).replace(/(?<=[.!?])\s+/g, '<br>');
const chevron = '<svg class="ui-symbol" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" width="18" height="18" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const arrow = '<span aria-hidden="true">→</span>';
const ext = (url, label, cls = '', showArrow = true) => `<a class="${cls}" href="${e(url)}" target="_blank" rel="noopener noreferrer">${label}${showArrow ? ` ${arrow}` : ''}<span class="sr-only"> (새 탭)</span></a>`;
const icons = {
  unity: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Zm0 0v10m9-5-9 5-9-5m9 5v10"/>',
  csharp: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><text x="5.1" y="15.5" fill="currentColor" stroke="none" font-size="10" font-family="Arial" font-weight="bold">C#</text>',
  visualstudio: '<path d="m16 3 6 2v14l-6 2-9-8-4 4-2-1V8l2-1 4 4 9-8Zm0 4-6 5 6 5V7ZM3 10v4l2-2-2-2Z"/>',
  firebase: '<path d="m4 17 2-14 5 9 3-6 6 12-8 4-8-5Zm0 0 7-5m3-6-3 6 9 6"/>',
  github: '<path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1-.3-1.5-.7-2 3.4-.4 6.7-1.6 6.7-7A5.4 5.4 0 0 0 19.5 5c.1-1-.1-2-.5-3-1.3 0-3 1-4 1.6a15 15 0 0 0-6 0C8 3 6.3 2 5 2c-.4 1-.6 2-.5 3A5.4 5.4 0 0 0 3 9c0 5.4 3.3 6.6 6.7 7-.4.5-.7 1-.7 2v4"/>',
  systems: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><path d="M17 4v5H4v8h5m1 0h4"/>',
  network: '<circle cx="12" cy="5" r="3"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/><path d="m10 8-4 7m8-7 4 7M8 18h8"/>',
  spark: '<path d="m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3 3-7Z"/>'
};
const brandIcons={unity:'unity.svg',csharp:'csharp.svg',visualstudio:'visualstudio.svg',firebase:'firebase.svg',github:'github.svg'};
const icon = (name, label = '', cls = '') => {
  if(brandIcons[name])return `<img class="icon brand-icon icon-${name} ${cls}" src="${new URL(site.url).pathname}assets/icons/${brandIcons[name]}" width="24" height="24" alt="${e(label)}" decoding="async">`;
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" ${label ? `role="img" aria-label="${e(label)}"` : 'aria-hidden="true"'}>${icons[name] || icons.systems}</svg>`;
};
const badges = values => values.length ? `<ul class="tags" aria-label="기술과 프로젝트 정보">${values.map(t=>`<li>${e(t)}</li>`).join('')}</ul>` : '';
const tools = p => `<ul class="tool-icons" aria-label="개발 도구">${p.technologies.filter(name=>name!=='C#').map(name => {const label=name+((p.plannedTechnologies||[]).includes(name)?' | 도입 예정':'');return `<li title="${e(label)}">${icon(({Unity:'unity','C#':'csharp','Visual Studio':'visualstudio',Firebase:'firebase'})[name] || 'systems', label)}</li>`;}).join('')}</ul>`;
const sectionHeading = (no, eyebrow, title, description = '') => `<div class="section-heading reveal"><div><p class="eyebrow"><span>${no}</span> ${eyebrow}</p><h2>${title}</h2></div>${description ? `<p class="section-description">${description}</p>` : ''}</div>`;
// Match detail navigation type sizes while keeping the mobile home menu on one row.
const homeStyle = `<style>
@media(min-width:1100px){.home-page .skill-item:last-child{padding-bottom:20px}.home-page .skill-item:last-child p{line-height:1.75}.home-page .skill-item:last-child>.small-link{padding-block-start:10px}}
.pipeline-card{display:flex;align-items:center;gap:18px;width:60%;margin:22px auto 0;padding:18px 22px;border:1px solid #44727b;border-radius:16px;background:#2a3843;color:var(--text)}
.pipeline-card:is(:hover,:focus-visible){background:#304650;border-color:var(--accent)}
.pipeline-card img{flex:none;width:60px;height:60px}
.pipeline-card .mono{display:block;color:#83dbda;font-size:12px;line-height:1.5;letter-spacing:.075em}
.pipeline-card strong{display:block;margin-top:3px;font-size:23px;line-height:1.35;letter-spacing:-.04em}
.pipeline-card .pipeline-arrow{display:grid;place-items:center;margin-left:auto;flex:none;width:38px;height:38px;border-radius:50%;background:#1d303a;color:#83dbda;font-size:23px;line-height:1}
@media(max-width:740px){.pipeline-card{width:100%;max-width:440px;gap:12px;padding:15px 16px}.pipeline-card img{width:46px;height:46px}.pipeline-card .mono{font-size:10px}.pipeline-card strong{font-size:clamp(16px,5vw,21px)}.pipeline-card .pipeline-arrow{width:30px;height:30px;font-size:18px}}
.home-toc.detail-toc>.mono{font-size:15.18px}
.home-toc.detail-toc nav a{font-size:15.4px}
.home-toc.detail-toc nav a>span{font-size:13.2px}
@media(max-width:600px){.home-toc.detail-toc nav a{font-size:14.3px}}
@media(max-width:420px){.home-page .home-toc{padding-inline:3px}.home-toc nav a{padding-inline:clamp(1px,calc(10vw - 32px),8px);gap:3px}}
</style>`;
const navItems = [['about','소개'],['projects','프로젝트'],['skills','기술 역량'],['experience','개발 경험']];

function header(prefix, detail) {
  const skip = '<a class="skip-link" href="#main">본문으로 바로 가기</a>';
  if (!detail) {
    const items = navItems.map(([id,title],i) =>
      `<a href="#${id}"${i===0?' aria-current="location"':''}><span>${String(i+1).padStart(2,'0')}</span>${title}</a>`
    ).join('');
    return `${skip}<header class="home-toc detail-toc"><p class="mono">목차</p><nav aria-label="메인 목차">${items}</nav></header>`;
  }
  return `${skip}<header class="site-header"><button class="menu-toggle" aria-label="메뉴 열기" aria-controls="primary-nav" aria-expanded="false" hidden><span></span><span></span><span></span></button><nav id="primary-nav" aria-label="주 메뉴">${navItems.map(([id,title])=>`<a href="${prefix}#${id}">${title}</a>`).join('')}</nav></header>`;
}

function shell({title, description, route='', body, prefix='./', detail=false, image='assets/images/og-profile-dark.png', notFound=false, hamPochaAssets=false, pipelineAssets=false, hamDetail=false}) {
  const url = new URL(route, site.url).href;
  const isPipeline = route === `projects/${pipeline.slug}/`;
  const portfolioStyle = !detail || isPipeline
    ? `<link rel="stylesheet" href="${prefix}assets/portfolio.css?v=${assetVersion['portfolio.css']}">` : '';
  const cycleScript = isPipeline
    ? `<script defer src="${prefix}assets/production-cycle.js?v=${assetVersion['production-cycle.js']}"></script>` : '';
  return `<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="dark light"><title>${e(title)}</title><meta name="description" content="${e(description)}"><meta name="theme-color" content="#222831">${notFound?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${url}">`}<meta property="og:type" content="website"><meta property="og:locale" content="ko_KR"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${new URL(image, site.url).href}"><meta name="twitter:card" content="summary_large_image"><link rel="icon" type="image/svg+xml" href="${prefix}assets/images/favicon.svg"><link rel="stylesheet" href="${prefix}assets/site.css?v=${assetVersion['site.css']}"><script src="${prefix}assets/site.js?v=${assetVersion['site.js']}" defer></script><script src="${prefix}assets/player.js?v=${assetVersion['player.js']}" defer></script>${hamPochaAssets ? `<link rel="stylesheet" href="${prefix}assets/ham-pocha.css?v=${assetVersion['ham-pocha.css']}"><script src="${prefix}assets/ham-pocha.js?v=${assetVersion['ham-pocha.js']}" defer></script>` : ''}${notFound ? '' : `<script src="${prefix}assets/visits.js?v=${assetVersion['visits.js']}" data-api="${e(visitsApi)}" defer></script>`}${detail ? '' : homeStyle}${pipelineAssets ? `<link rel="stylesheet" href="${prefix}assets/game-production-pipeline.css?v=${assetVersion['game-production-pipeline.css']}">` : ''}${hamDetail ? `<link rel="stylesheet" href="${prefix}assets/ham-pocha-detail.css?v=${assetVersion['ham-pocha-detail.css']}">` : ''}${portfolioStyle}${cycleScript}</head><body id="top" class="${detail ? 'detail-page' : 'home-page'}">${header(prefix,detail)}${body}</body></html>\n`;
}

function artwork(p,prefix){
  if(p.cardIllustration){
    const illustration=`${prefix}${p.cardIllustration}`;
    return `<div class="slime-card-art illustrated-card-art"><img class="card-scene" src="${illustration}" alt="" width="1671" height="941" loading="lazy"><img class="card-app-icon" src="${prefix}${p.thumbnail}" alt="${e(p.thumbnailAlt)}" width="1254" height="1254" loading="lazy"><img class="card-screen" src="${illustration}" alt="" width="1671" height="941" loading="lazy"></div>`;
  }
  return p.cardArtwork ? `<div class="slime-card-art"><img class="card-scene" src="${prefix}${e(p.cardArtwork.scene)}" alt="" width="720" height="1560" loading="lazy"><img class="card-app-icon" src="${prefix}${p.thumbnail}" alt="${e(p.thumbnailAlt)}" width="1254" height="1254" loading="lazy"><img class="card-screen" src="${prefix}${e(p.cardArtwork.screen)}" alt="슬라임키우기 전투 화면" width="720" height="1560" loading="lazy"></div>` : `<img src="${prefix}${p.thumbnail}" alt="${e(p.thumbnailAlt)}" width="1000" height="625" loading="lazy" decoding="async">`;
}

function card(p, prefix='./') {
  return `<article class="project-card reveal" aria-labelledby="project-${p.slug}"><a class="project-cover" href="${prefix}projects/${p.slug}/" tabindex="-1" aria-hidden="true">${artwork(p,prefix)}${p.placeholder?'<span class="cover-label">임시 커버, 실제 게임 화면 준비 중</span>':''}</a><div class="project-card-body"><div class="project-overline"><span>${e(p.cardGenre || p.genre)}</span><span class="status ${p.statusKind}">${e(p.status)}</span></div><div class="card-title-row"><h3 id="project-${p.slug}"><a href="${prefix}projects/${p.slug}/">${e(p.title)}${p.cardSubtitle?`<span class="project-english-name" lang="en">${e(p.cardSubtitle)}</span>`:''}</a></h3>${tools(p)}</div><p class="project-description">${e(p.cardDescription || p.description)}</p><p class="project-role">${e(p.cardTeamSize ?? p.teamSize)}</p>${badges(p.cardTags||p.tags.slice(0,3))}<div class="project-actions">${p.githubUrl?ext(p.githubUrl,`${icon('github')} GitHub Repository`,'repository-link',false):'<span class="repository-link unavailable" aria-disabled="true">'+icon('github')+' '+e(p.repositoryStatus || '게임 코드 비공개')+'</span>'}<a class="view-project" href="${prefix}projects/${p.slug}/" aria-label="${e(p.title)} 상세 페이지 보기">View Project</a></div></div></article>`;
}

function home() {
  return shell({title: `${site.name} - ${site.role}`, description: 'Unity와 C#으로 게임플레이 시스템을 설계하고 구현하는 김명준의 개인 포트폴리오.', body:`<main id="main"><section id="about" class="about-section" aria-labelledby="hero-title"><output id="visit-counts" hidden aria-label="방문 통계"></output><div class="about-panel"><h1 id="hero-title" class="hero-entry">${e(site.role)}</h1><div class="profile-row"><figure class="profile-picture hero-entry"><button type="button" class="profile-toggle" aria-label="${e(site.name)} 프로필 정보" aria-controls="profile-identity" aria-expanded="false"><img src="./${site.portrait}" alt="${e(site.portraitAlt)}" width="240" height="240"><span id="profile-identity" class="profile-overlay"><strong>${e(site.name)}</strong><span>${e(site.role)}</span></span></button>${site.portraitPlaceholder ? '<figcaption>프로필 사진 준비 중</figcaption>' : ''}</figure><div class="profile-links hero-entry"><div class="profile-name">${e(site.name)} ${e(site.englishName)}</div><button type="button" class="email-copy" data-email="${e(site.email)}" aria-label="이메일 주소 복사: ${e(site.email)}"><span class="email-value">${e(site.email)}</span></button><a href="${e(site.github)}" target="_blank" rel="noopener noreferrer">GitHub<span class="sr-only"> (새 탭)</span></a><a href="${e(site.blog)}" target="_blank" rel="noopener noreferrer">Blog<span class="sr-only"> (새 탭)</span></a><div class="profile-actions"><a href="#projects">대표 프로젝트</a><a href="./projects/${pipeline.slug}/">제작 파이프라인</a></div><p id="email-copy-status" class="copy-status" role="status" aria-live="polite"></p></div></div><div class="about-copy hero-entry"><p><strong>${e(site.introduction)}</strong></p>${site.introductionDetails.map(text=>`<p>${e(text).replaceAll('\n','<br>')}</p>`).join('')}</div></div></section>
<section id="projects" class="section container" aria-labelledby="projects-heading"><h2 id="projects-heading" class="section-title reveal">프로젝트</h2><div class="project-grid">${projects.map(p=>card(p)).join('')}</div>
<a class="pipeline-card reveal" href="./projects/${pipeline.slug}/"><img src="./${e(pipeline.thumbnail)}" width="76" height="76" alt=""><span class="card-copy"><strong>${e(pipeline.title)}</strong><small>${e(pipeline.cardDescription)}</small></span><span class="open-pipe">제작 과정 보기</span></a></section>
<section id="skills" class="section container" aria-labelledby="skills-heading"><h2 id="skills-heading" class="section-title reveal">기술 역량</h2><div class="skills-grid">${skills.map(s=>`<article class="skill-item reveal"><h3>${icon(s.icon)}${e(s.title)}</h3><p>${s.text.split('\n').map(sentence=>`<span class="skill-sentence">${e(sentence)}</span>`).join('')}</p><a class="small-link" href="${e(s.url)}">적용 사례 보기</a></article>`).join('')}
<article class="skill-item reveal"><h3>${icon('systems')}Codex | Unity MCP | CLI</h3><p><span class="skill-sentence">AI 역할 분담과 작업 인계, 독립 QA</span><span class="skill-sentence">Unity 작업과 프로젝트별 검증 자동화</span><span class="skill-sentence">에디터 도구 제작과 게임 기능 재사용</span></p><a class="small-link" href="./projects/${pipeline.slug}/#systems">파이프라인 구성 보기</a></article></div></section>
<section id="experience" class="section experience-section container" aria-labelledby="experience-heading"><h2 id="experience-heading" class="section-title reveal">개발 경험</h2><div class="experience-list">${[...experience, pipelineExperience, pathway].map(x=>{const inner=`<span class="experience-time">${e(x.time)}</span><div><h3>${e(x.title)}<span>${e(x.type)}</span></h3><p>${e(x.summary || x.text).replaceAll('\n', '<br>')}</p></div>${chevron}`;return x.url?ext(x.url,inner,'experience-item reveal',false):`<a class="experience-item reveal" href="./projects/${x.slug}/">${inner}</a>`;}).join('')}</div></section></main>`});
}


function projectResources(p,prefix){
 const downloads=(p.resources||[]).map(r=>`<div class="download-resource"><a class="resource-preview" href="${prefix}${e(r.previewSrc||r.src)}" target="_blank" rel="noopener noreferrer"><span>${e(r.label)}</span><span class="resource-preview-label" aria-hidden="true">미리보기</span><span class="sr-only"> (새 탭 미리보기)</span></a><a class="download-label" href="${prefix}${e(r.src)}" download="${e(r.filename)}" aria-label="${e(r.label)} 다운로드">다운로드</a></div>`).join('');
 return downloads + `</div>`;
}

function fullPlayer(video, prefix, label, errorMessage = '영상을 불러오지 못했습니다. 하단 프로젝트 자료의 다운로드 링크로 확인해주세요.', preload = 'metadata'){
 return video?`<div class="film-player" data-film-player><video controls playsinline preload="${e(preload)}" poster="${prefix}${e(video.poster)}" aria-label="${e(label)}"><source src="${prefix}${e(video.src)}" type="video/mp4">동영상 재생을 지원하지 않는 브라우저입니다.</video><button class="film-center" aria-label="영상 재생" hidden>▶</button><span class="film-speed" role="status" hidden>2×</span><button class="film-controls-trigger" aria-label="재생 조작 바 표시" hidden></button><div class="film-controls" hidden><input class="film-seek" type="range" min="0" max="100" value="0" step="0.1" aria-label="영상 재생 위치"><div class="film-toolbar"><button data-play aria-label="재생">▶</button><span class="film-time" aria-live="off">0:00 / 0:00</span><button data-mute aria-label="음소거">음소거</button><button data-fullscreen aria-label="전체화면">전체화면</button></div></div><p class="film-error" role="status" hidden>${e(errorMessage)}</p></div>`:'';
}

function landscapePlayer(video, prefix) {
  return fullPlayer(video, prefix, video.title, '영상을 불러오지 못했습니다. 잠시 뒤 다시 재생해 주세요.', 'none');
}

function optionalVideo(video, prefix) {
  return video ? `<details class="gameplay-video-details full-gameplay-landscape">
    <summary>${e(video.title)} 보기<span>5분</span></summary>
    ${landscapePlayer(video, prefix)}
  </details>` : '';
}

function gameplayCarousel(p, prefix) {
  const clips = p.videos ?? [];
  const heading = p.galleryTitle ?? (clips.length ? '플레이 장면' : '스크린샷');
  const clipCards = clips.map(clip => `
    <figure class="gameplay-carousel-card gameplay-clip">
      <video data-gameplay poster="${prefix}${e(clip.poster)}" width="1080" height="2340" muted loop playsinline preload="none" tabindex="0" role="button" aria-label="${e(clip.title)} 일시정지 또는 재생">
        <source src="${prefix}${e(clip.webSrc)}" type="video/mp4">
        <source src="${prefix}${e(clip.src)}" type="video/mp4">
        <a href="${prefix}${e(clip.src)}">영상 열기</a>
      </video>
      <figcaption>${e(clip.title)}</figcaption>
    </figure>`).join('');
  const highlight = p.highlightVideo;
  const highlightCard = highlight ? `
    <figure class="gameplay-carousel-card full-gameplay-landscape full-gameplay-wide">
      ${landscapePlayer(highlight, prefix)}
      <figcaption>${e(highlight.title)}</figcaption>
    </figure>` : '';
  const shotCards = p.screenshots.map(shot => `
    <figure class="gameplay-carousel-card">
      <a href="${prefix}${e(shot.src)}" target="_blank" rel="noopener noreferrer" aria-label="${e(p.highlightVideo ? shot.caption : shot.alt)} 원본 보기">
        <img src="${prefix}${e(shot.src)}" alt="${e(shot.alt)}" width="${shot.width}" height="${shot.height}" loading="lazy" decoding="async">
      </a>
      <figcaption>${e(shot.caption)}</figcaption>
    </figure>`).join('');
  return `<div class="gameplay-carousel${clips.length ? ' portrait-gallery' : ''}">
    <h3>${heading}</h3>
    <div class="gameplay-carousel-track" role="region" aria-label="${heading} 갤러리" tabindex="0">
      ${highlightCard}${clipCards}${shotCards}
    </div>
    <div class="gameplay-carousel-controls">
      <button type="button" data-gallery-previous aria-label="이전 화면" disabled>←</button>
      <button type="button" data-gallery-next aria-label="다음 화면">→</button>
    </div>
  </div>`;
}

function landscapeGameplay(p, prefix) {
  return `<div class="full-gameplay-landscape">
    <h3>${e(p.featureVideo.title)}</h3>
    ${landscapePlayer(p.featureVideo, prefix)}
  </div>
  ${gameplayCarousel(p,prefix)}
  ${p.gameplayLinks?.length ? `<div class="gameplay-external-links">${p.gameplayLinks.map(link => ext(link.url, e(link.label), 'detail-button', false)).join('')}</div>` : ''}`;
}

function evidence(links) {
  if (!links?.length) return '';
  const items = links.map(([label,url]) => url.startsWith('../')
    ? `<a class="small-link" href="${e(url)}">${e(label)} ${arrow}</a>`
    : ext(url,e(label),'small-link'));
  return '<p class="case-links">' + items.join('') + '</p>';
}

function descriptionRows(entries, className = 'pp-rows') {
  return `<dl class="${className}">${entries.map(([term, ...definitions]) =>
    `<div><dt>${e(term)}</dt>${definitions.map(value => `<dd>${e(value)}</dd>`).join('')}</div>`
  ).join('')}</dl>`;
}

function workflow(title, steps) {
  return `<figure class="pp-flow"><figcaption>${e(title)}</figcaption><ol>${
    steps.map(step => `<li>${e(step)}</li>`).join('')
  }</ol></figure>`;
}

function gameplayTiles(project, prefix) {
  const cards = project.gameplayContent.map(({ screenshot, title, text }) => {
    const shot = project.screenshots[screenshot];
    const src = prefix + e(shot.src);
    return `<article>
      <a href="${src}" target="_blank" rel="noopener noreferrer" aria-label="${e(shot.caption)} 원본 보기">
        <img src="${src}" width="1920" height="1080" alt="${e(shot.alt)}" loading="lazy" decoding="async">
      </a>
      <div><h3>${e(title)}</h3><p>${e(text)}</p></div>
    </article>`;
  });
  return `<div class="tiles">${cards.join('')}</div>`;
}

function systemCards(systems, detailCopy) {
  const [scene, ...others] = systems;
  const cards = others.map(({title,text}, index) =>
    `<div><dt><span>${String(index+2).padStart(2,'0')}</span>${e(title)}</dt><dd>${detailCopy(text)}</dd></div>`
  );
  return `<h3 class="scene-title"><span class="pp-label">01</span> ${e(scene.title)}</h3>
    <p>${detailCopy(scene.text)}</p>${workflow(scene.flowTitle, scene.steps)}${evidence(scene.links)}
    <dl class="pp-systems">${cards.join('')}</dl>`;
}


function caseExamples(groups, detailCopy) {
  const paragraphs = texts => texts.map(text => `<p>${detailCopy(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</p>`).join('');
  return groups.map(group => {
    const cases = group.cases.map((item, index) => {
      const table = item.table;
      const comparison = table ? `<div class="ai-case-table-wrap" role="region" aria-label="${e(table.caption)}" tabindex="0">
        <table class="ai-case-table">
          <caption>${e(table.caption)}</caption>
          <thead><tr>${table.headings.map(heading => `<th scope="col">${e(heading)}</th>`).join('')}</tr></thead>
          <tbody>${table.rows.map(([label, ...values]) => `<tr><th scope="row">${e(label)}</th>${values.map(value => `<td>${e(value)}</td>`).join('')}</tr>`).join('')}</tbody>
        </table>
      </div>` : '';
      const split = item.comparisonAfter ?? 1;
      const content = item.comparison
        ? paragraphs(item.paragraphs.slice(0, split)) + descriptionRows(item.comparison, 'pp-compare') + paragraphs(item.paragraphs.slice(split))
        : workflow(item.flowTitle, item.steps) + paragraphs(item.paragraphs);
      const sample = item.summary
        ? `<details class="token-sample"><summary>${e(item.summary)}</summary><p>${e(item.sample)}</p>${comparison}<p>${e(item.limits)}</p></details>`
        : comparison;
      return `<article class="pp-case"${item.id ? ` id="${e(item.id)}"` : ''}><span class="pp-label">사례 ${index+1}</span><h4>${e(item.title)}</h4>${content}${paragraphs(item.after ?? [])}${sample}${evidence(item.links)}</article>`;
    }).join('');
    return `<div class="ai-case-group"><h3>${e(group.title)}</h3>${cases}</div>`;
  }).join('');
}

function gameSections(p, prefix) {
  const hasGameplayContent = Boolean(p.gameplayContent?.length);
  const detailCopy = value => e(value).replaceAll('\n', '<br>');
  const flow = `<div class="flow-diagram" role="group" aria-label="${e(p.architectureLabel)}"><p class="mono">${e(p.architectureLabel)}</p><ol>${p.flow.map(t=>`<li>${e(t)}</li>`).join('')}</ol></div>`;
  const articles = items => `<div class="system-list">${items.map(({title,text,links})=>`<article><h3>${e(title)}</h3><p>${detailCopy(text)}</p>${evidence(links)}</article>`).join('')}</div>`;
  const contributions = {
    id: 'contributions',
    label: p.contributionsTocLabel ?? (p.caseGroups ? p.contributionsTitle : hasGameplayContent ? 'AI 협업과 작업 관리' : '담당 작업'),
    eyebrow: hasGameplayContent ? 'AI DEVELOPMENT WORKFLOW' : 'MY CONTRIBUTIONS',
    title: p.contributionsTitle,
    body: p.caseGroups ? `${descriptionRows(p.contributionsNote)}${caseExamples(p.caseGroups, detailCopy)}` : `<p>${detailCopy(p.contributionsNote)}</p><div class="contribution-list">${p.contributions.map((c,i)=>`<article><span class="contribution-index mono">0${i+1}</span><div>${c.stage&&c.stage!=='구현 이력'?`<span class="quiet-label">${e(c.stage)}</span>`:''}<h3>${e(c.title)}</h3><p>${detailCopy(c.text)}</p>${evidence(c.links)}</div></article>`).join('')}</div>`,
  };
  const systems = {
    id: 'systems',
    label: hasGameplayContent ? p.systemsTitle : '핵심 시스템',
    eyebrow: 'CORE SYSTEMS',
    title: p.systemsTitle ?? '플레이를 받치는 구조',
    body: (hasGameplayContent ? systemCards(p.systems, detailCopy) : flow + articles(p.systems)) + optionalVideo(p.technicalVideo, prefix),
  };
  return [
    {
      id: 'overview',
      label: hasGameplayContent ? '핵심 플레이' : '게임 개요',
      eyebrow: 'GAME OVERVIEW',
      title: hasGameplayContent ? '숲에서 포차까지, 햄스터의 하루' : '어떤 게임인가요?',
      body: `<p class="lead">${hasGameplayContent ? detailCopy(p.overview) : lines(p.overview)}</p>${hasGameplayContent ? workflow(p.architectureLabel, p.flow) : `<ul class="feature-list">${p.features.map(t=>`<li>${e(t)}</li>`).join('')}</ul>`}${hasGameplayContent ? '' : badges(p.tags)}${p.developmentFocus ? `<h3 class="pp-subhead">제작 시 가장 공들인 부분</h3>${descriptionRows(p.developmentFocus)}` : ''}`,
    },
    ...(p.highlightVideo || p.screenshots.length || p.videos?.length || p.fullVideo ? [{
      id: 'gameplay',
      label: '플레이 화면',
      eyebrow: 'GAMEPLAY',
      title: '플레이 들여다보기',
      body: p.highlightVideo ? landscapeGameplay(p, prefix) : `${p.screenshots.length || p.videos?.length ? gameplayCarousel(p,prefix) : ''}${p.fullVideo?`<div class="full-gameplay"><h3>전체 플레이 영상</h3>${fullPlayer(p.fullVideo, prefix, `${p.title} 전체 플레이 영상`)}<p class="film-help">화면 오른쪽을 누르고 있는 동안 2배속으로 재생됩니다.</p></div>`:''}`,
    }] : []),
    ...(hasGameplayContent ? [{
      id: 'gameplay-content',
      label: '플레이 콘텐츠',
      eyebrow: 'GAMEPLAY CONTENT',
      title: '플레이 콘텐츠',
      body: gameplayTiles(p, prefix),
    }, systems, {
      id: 'sdk',
      label: p.sdk.title,
      eyebrow: 'EXTERNAL SERVICES',
      title: p.sdk.title,
      body: workflow(p.sdk.flowTitle, p.sdk.steps) + descriptionRows(p.sdk.rows),
    }, contributions] : [contributions, systems]),
    ...(p.problem ? [{
      id: 'problem-solving',
      label: '개발과 문제 해결',
      eyebrow: 'DEVELOPMENT & PROBLEM SOLVING',
      title: p.problem.title,
      body: p.problem.cases ? p.problem.cases.map(item => `<article class="problem-case"><h3>${e(item.title)}</h3><dl class="problem-steps">${[['문제 상황',item.context],['원인과 접근',item.approach],['변경과 확인 결과',item.result]].filter(([,text])=>text).map(([label,text])=>`<div><dt>${label}</dt><dd>${e(text)}</dd></div>`).join('')}</dl>${evidence(item.links)}</article>`).join('') : `<dl class="problem-steps">${[['문제 상황',p.problem.context],['접근',p.problem.approach],['현재 진행 상황',p.problem.result]].map(([k,v])=>`<div><dt>${k}</dt><dd>${lines(v)}</dd></div>`).join('')}</dl>`,
    }] : []),
    {
      id: 'resources',
      label: '프로젝트 자료',
      eyebrow: 'PROJECT RESOURCES',
      title: '프로젝트 자료',
      body: `<div class="resource-list">${p.githubUrl?`<a class="resource-link" href="${e(p.githubUrl)}" target="_blank" rel="noopener noreferrer">${icon('github')} GitHub Repository<span class="sr-only"> (새 탭)</span></a>`:'<p>게임 코드 비공개</p>'}${projectResources(p,prefix)}`,
    },
  ];
}

function detail(p, index) {
  const prefix='../../';
  const isPipeline = p === pipeline;
  const hamDetail = p.slug === 'ham-pocha';
  const divider = isPipeline || hamDetail ? '|' : '/';
  const other=projects.filter(x=>x.slug!==p.slug);
  const detailCopy = value => e(value).replaceAll('\n', '<br>');
  const sections = isPipeline ? pipelineSections(p, pathway, {e, ext, lines}) : gameSections(p, prefix);
  const sectionNumber = index => String(index + 1).padStart(2, '0');
  const iconCover = isPipeline || p.cardArtwork || p.cardIllustration;
  return shell({title:`${p.title} - 김명준의 게임 개발 포트폴리오`,description:p.description.replaceAll('\n', ' '),route:`projects/${p.slug}/`,prefix,detail:true,pipelineAssets:isPipeline || hamDetail,hamDetail,image:p.thumbnail,hamPochaAssets:Boolean(p.screenshots.length || p.videos?.length),body:`<main id="main" class="detail-main"><div class="container"><nav class="breadcrumb" aria-label="현재 위치"><a href="../../#projects">프로젝트</a><span aria-hidden="true">/</span><span aria-current="page">${e(p.title)}</span></nav><section class="project-hero" aria-labelledby="detail-title"><div class="detail-title-row hero-entry"><div><p class="eyebrow">PROJECT ${p.id} <span>${divider} ${e(p.subtitle)}</span></p><h1 id="detail-title">${e(p.title)}</h1><p class="detail-subtitle">${isPipeline ? e(p.description) : lines(p.description).replaceAll('\n', '<br>')}</p>${p.highlightVideo ? '<a class="detail-button ham-pocha-case-link" href="#contributions">AI 협업 사례 바로 보기 <span aria-hidden="true">↓</span></a>' : ''}${p.storeUrl ? ' ' + ext(p.storeUrl, 'Google Play ↗', 'detail-button ham-pocha-case-link', false) : ''}</div>${p.showDetailStatus===false||p.statusKind==='history'?'':`<span class="status ${p.statusKind}"><i aria-hidden="true"></i>${e(p.status)}</span>`}</div><figure class="detail-cover hero-entry${iconCover?' detail-app-icon':''}${p.placeholder?' detail-placeholder':''}">${iconCover?`<img src="${prefix}${p.thumbnail}" alt="${e(p.thumbnailAlt)}" width="1254" height="1254">`:artwork(p,prefix)}<figcaption>${p.placeholder?e(p.title)+' 콘셉트 이미지':isPipeline?'파이프라인 아이콘':iconCover?'앱 아이콘':'게임 대표 화면'}</figcaption></figure><dl class="project-facts">${[[isPipeline?'분야':'장르',p.genre],['플랫폼',p.platform],['개발 기간',p.developmentPeriod],['개발 인원',p.teamSize],['담당 역할',p.role],[isPipeline?'게임 제작':'기술',[p.engine,p.language,...(p.additionalTechnologies||[])].join(isPipeline?' / ':' | ')]].map(([k,v])=>`<div><dt>${e(k)}</dt><dd>${detailCopy(v)}</dd></div>`).join('')}${isPipeline ? `<div><dt>공용 기억과 스킬</dt><dd><a href="#stack">${e(p.sharedTechnologies.join(' / '))}</a></dd></div>` : ''}</dl></section></div>
<div class="detail-body container"><aside class="detail-toc"><p class="mono">IN THIS PROJECT</p><nav aria-label="프로젝트 목차">${sections.map(({id,label},i)=>`<a href="#${id}"><span>${sectionNumber(i)}</span>${label.includes('\n') ? `<div>${e(label).replaceAll('\n','<br>')}</div>` : e(label)}</a>`).join('')}</nav><a class="detail-button" href="../../#projects">${isPipeline ? '' : '<span aria-hidden="true">←</span> '}프로젝트 목록</a></aside><div class="detail-content">
${sections.map(({id,eyebrow,title,body},i) =>
  `<section id="${id}" class="detail-section reveal"><p class="eyebrow">${sectionNumber(i)} ${divider} ${eyebrow}</p><h2>${e(title)}</h2>${body}</section>`
).join('\n')}
<section class="other-projects section"><div class="container"><div class="section-heading"><div><p class="eyebrow">KEEP EXPLORING</p><h2>다른 게임 보러가기</h2></div><a class="small-link" href="../../#projects">전체 프로젝트</a></div>${other.map(x=>`<a class="next-project" href="../${x.slug}/"><span class="mono">${projects.indexOf(x)>index?'NEXT':'PREVIOUS'} PROJECT ${divider} ${x.id}</span><strong>${e(x.title)}</strong>${isPipeline ? chevron : arrow}</a>`).join('')}</div></section></div></div></main>`});
}

await mkdir(out, {recursive:true});
await writeFile(resolve(out,'index.html'),home());
for (const [i,p] of detailProjects.entries()) {
  await mkdir(resolve(out,'projects',p.slug),{recursive:true});
  await writeFile(resolve(out,'projects',p.slug,'index.html'),detail(p,i));
}
// 404는 임의 깊이 URL에서도 배포 기본 경로로 돌아갈 수 있도록 절대 경로를 사용합니다.
const notFoundPrefix = new URL(site.url).pathname;
await writeFile(resolve(out,'404.html'),shell({title:'페이지를 찾을 수 없습니다 - 김명준',description:'요청한 페이지를 찾을 수 없습니다.',notFound:true,prefix:notFoundPrefix,detail:true,body:`<main id="main" class="not-found container"><p class="eyebrow">404 / LOST IN THE LEVEL</p><h1>잠시, 다른 길로<br>오셨네요<span class="period">.</span></h1><p>주소가 바뀌었거나 존재하지 않는 페이지입니다.</p><a class="button button-dark" href="${notFoundPrefix}#projects">프로젝트로 돌아가기 →</a></main>`}));
await writeFile(resolve(out,'.nojekyll'),'');
await writeFile(resolve(out,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${site.url}sitemap.xml\n`);
await writeFile(resolve(out,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['',...detailProjects.map(p=>`projects/${p.slug}/`)].map(p=>`<url><loc>${new URL(p,site.url).href}</loc></url>`).join('')}</urlset>\n`);
console.log(`정적 HTML 생성 완료: 메인 + 프로젝트 ${detailProjects.length}개 + 404`);
