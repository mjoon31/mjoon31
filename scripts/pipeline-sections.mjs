// 게임 상세와 같은 목차, 섹션, 하단 탐색을 사용하고 본문만 구성합니다.
export function pipelineSections(p, pathway, { e, ext, lines }) {
  const rows = (pairs, cls = '', format = e) => `<dl class="pp-rows${cls ? ' '+cls : ''}">${pairs.map(([term, text]) =>
    `<div><dt>${e(term)}</dt><dd>${format(text)}</dd></div>`).join('')}</dl>`;
  const sequence = (caption, steps, cls) => `<figure class="pp-flow ${cls}">
    <figcaption>${e(caption)}</figcaption>
    <ol>${steps.map(step => `<li>${e(step)}</li>`).join('')}</ol>
  </figure>`;
  const wiki = (path, label, cls='small-link') => ext(p.wiki + path, e(label), cls, false);
  const dimensions = {
    'camera-preview': [1920,1080],
    'truck-before': [512,512], 'truck-after': [512,512],
    covered: [1008,720], fade: [1008,720], grid: [810,615], shadow: [966,700],
  };
  const examples = (items, page, diagram=false) => items.map(tool=>{
    const id = 'tool-photo-'+tool.anchor;
    const photos = tool.pictures.map(([file,label]) =>
      `<span><img src="../../assets/media/pipeline/${e(file)}.${diagram ? "svg" : "png"}" alt="${e(tool.name)} - ${e(label)}" width="${diagram ? 480 : dimensions[file][0]}" height="${diagram ? 210 : dimensions[file][1]}" loading="lazy">${tool.pictures.length>1?`<span>${e(label)}</span>`:''}</span>`
    ).join('');
    // 햄포차 상세의 기존 링크를 소품 그림자 예시에 연결합니다.
    const anchor = tool.anchor === 'shadow' ? ' id="shadow-regression"' : '';
    return `<div${anchor}><dt>${wiki(page+'#'+tool.anchor,tool.name,'pp-doc')}</dt><dd>${lines(tool.text)}</dd>
      <dd class="pp-media">
        <button class="pp-photos" popovertarget="${id}" aria-label="${e(tool.name)} 확대">${photos}</button>
        <figure id="${id}" class="pp-zoom" popover aria-label="${e(tool.name)}">
          <button popovertarget="${id}" popovertargetaction="hide" aria-label="닫기">닫기 ×</button>
          <h3>${e(tool.name)}</h3><div class="pp-photos">${photos}</div>
          <figcaption>${lines(tool.caption)}</figcaption>
        </figure>
      </dd></div>`;
  }).join('');
  const diagram = `<figure class="production-cycle" id="cycle"><figcaption>게임 제작과 공용 기능의 활용</figcaption>

      <div class="cycle-body">
      <svg class="cycle-lines" aria-hidden="true" fill="none" stroke="#88c7c5" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path class="loop"/><path class="spine"/><path class="tips"/></svg>
      <div class="cycle-start"><b>이전 프로젝트</b><span>공용 도구와 게임 시스템</span><span>공통 기억과 프로젝트별 기록, 스킬</span></div>
      <div class="cycle-head"><span>기존 기능과 기록의 활용</span><span aria-hidden="true"></span><span>추가하거나 보완하는 내용</span></div>
      <ol>${p.flow.map(([step, use, update]) => `
        <li><strong>${e(step).replaceAll('\n', '<br>')}</strong>
          <span class="applied"><em>활용</em>${e(use)}</span>
          <span class="improved"><em>반영</em>${e(update)}</span></li>`).join('')}
      </ol>
      <div class="cycle-end"><b>다음 프로젝트</b><span>작업 기록을 참고해 보완한 도구와 시스템, 스킬을 골라 씁니다.</span></div></div>
  </figure>`;
  return [
    {
      id:'overview', label:'프로젝트 개요', eyebrow:'PROJECT OVERVIEW',
      title:p.heading,
      body:`<p>${e(p.overview)}</p>`,
    },
    {
      id:'workflow', label:'제작 과정', eyebrow:'PRODUCTION WORKFLOW',
      title:'게임 리뷰부터 기획과 본 제작까지',
      body:`${diagram}
        ${rows(p.workflow)}
        <div class="case-links">${ext(p.blog,'게임 리뷰 블로그 보기','small-link',false)}${wiki('Production-Workflow','게임 제작 흐름 자세히 보기')}</div>
        ${sequence('병행 작업 | 에셋 제작',p.assetFlow,'asset-line')}
        <p>${e(p.assets)}</p>
        ${sequence('병행 작업 | 필요에 따른 병렬 개발',p.parallelFlow,'parallel-line')}
        <p>${e(p.parallel)}</p>`,
    },
    {
      id:'contributions', label:'담당 작업', eyebrow:'MY CONTRIBUTIONS',
      title:'AI와의 역할 분담 및 검증 과정',
      body:`<p>${lines(p.assignment)}</p>
        <figure class="pp-roles" aria-label="한 기능을 검토하는 과정">
          <div class="pp-gate"><strong>개발자</strong>${e(p.roles[0][1])}</div>
          <div class="pp-fork" aria-hidden="true"></div>
          <dl>${p.roles.slice(1,-1).map(([role,job])=>`<div><dt>${e(role)}</dt><dd>${e(job)}</dd></div>`).join('')}</dl>
          <div class="pp-fork" aria-hidden="true"></div>
          <div class="pp-gate"><strong>개발자</strong>${e(p.roles[4][1])}</div>
        </figure>`,
    },
    {
      id:'systems', label:'핵심 시스템', eyebrow:'CORE SYSTEMS',
      title:'게임 제작에 활용하는 공용 시스템',
      body:`${rows(p.systems)}
        <h3 class="pp-subhead">공용 에디터 도구로 줄인 반복 작업</h3>
        <p>${lines(p.toolOrigin)}</p>
        <small class="pp-hint">도구 이름을 누르면 설명을, 사진을 누르면 확대 화면을 볼 수 있습니다.</small>
        <dl class="pp-rows pp-tools">${examples(p.tools,'Unity-Editor-Tools')}</dl>
        <h3 class="pp-subhead">공용 도구 확장</h3>
        ${rows(p.extensions,'pp-extensions',lines)}
        <h3 id="shared-game-systems" class="pp-subhead">다른 게임에서도 쓰는 핵심 기능</h3>
        <p>${lines(p.sharedOrigin)}</p>
        <dl class="pp-rows pp-tools">${examples(p.sharedSystems,'Shared-Game-Systems',true)}</dl>`,
    },
    {
      id:'memory', label:'기억과 스킬', eyebrow:'SHARED MEMORY &amp; SKILLS',
      title:'모든 프로젝트에서 함께 쓰는 기억과 스킬',
      body:`<div class="memory-grid" id="stack">
        <div class="memory-copy">${p.memory.map(([title,text]) => `<h3>${e(title)}</h3><p>${e(text)}</p>`).join('')}</div>
        <table class="stack" aria-label="공용 기억과 스킬에 사용한 기술">
          <thead><tr><th scope="col">구분</th><th scope="col">기술</th></tr></thead>
          <tbody>${p.stack.map(([label,value]) => `<tr><th scope="row">${e(label)}</th><td>${e(value)}</td></tr>`).join('')}</tbody>
        </table>
      </div>
      <h3 class="pp-subhead">게임 제작에 활용하는 프로젝트별 스킬</h3>
      <p>변경 사항 점검과 작업 인계는 공통으로 두고, 프로젝트마다 필요한 스킬만 추가합니다.</p>
      ${rows(p.projectSkills,'pp-skills')}`,
    },
    {
      id: 'resources', label: '교육 및 자료', eyebrow: 'PROJECT RESOURCES',
      title: 'OpenAI Academy | Codex Pathway',
      body: `<p>개발과 작업 인계를 효율적으로 관리하기 위해 Codex 트랙을 수료했습니다.</p>
        <ol class="pp-courses">${pathway.courses.map(([title, date, summary]) =>
          `<li><h3 lang="en">${e(title)}</h3><p><time datetime="${e(date.replaceAll('.','-'))}">${e(date)} 수료</time> - ${e(summary)}</p></li>`).join('')}</ol>
        <div class="resource-list">${ext(pathway.url,'Build with AI - Codex Pathway 수료증 보기','resource-link',false)}</div>`,
    },
  ];
}
