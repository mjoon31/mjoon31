// 게임 상세와 같은 목차, 섹션, 하단 탐색을 사용하고 본문만 구성합니다.
export function pipelineSections(p, pathway, { e, ext, lines }) {
  const rows = (pairs, cls) => `<dl class="pp-rows ${cls}">${pairs.map(([term, text]) =>
    `<div><dt>${e(term)}</dt><dd>${lines(text)}</dd></div>`).join('')}</dl>`;
  const sequence = (caption, steps) => `<figure class="pp-flow">
    <figcaption>${e(caption)}</figcaption>
    <ol>${steps.map(step => `<li>${e(step)}</li>`).join('')}</ol>
  </figure>`;
  const wiki = 'https://github.com/mjoon31/game-dev-pipeline-public/wiki/';
  const dimensions = {
    'truck-before': [512, 512],
    'truck-after': [512, 512],
    'id-before': [520, 150],
    'id-after': [520, 150],
    'covered': [1008, 720],
    'fade': [1008, 720],
    'grid': [810, 615],
    'shadow': [966, 700],
  };
  const renderPhotos = tool => tool.pictures.map(([file,label]) =>
    `<span><img src="../../assets/media/pipeline/${e(file)}.png" alt="${e(label)}" width="${dimensions[file][0]}" height="${dimensions[file][1]}" loading="lazy">${tool.pictures.length>1?`<span>${e(label)}</span>`:''}</span>`
  ).join('');
  const editorTools = p.tools.map((tool,i)=>{
    const id = 'tool-photo-'+i;
    const photos = renderPhotos(tool);
    const title = e(tool.name);
    const thumb = tool.ids ? `<span class="pp-id-chart"><span>Tree07</span><span>복제 직후</span><span>재발급 후</span>${['원본','복제본'].map((name,j)=>`<span>${name}</span><code>${e(tool.ids[0])}</code><code>${e(tool.ids[j])}</code>`).join('')}</span>` : photos;
    return `<div><dt>${title}</dt><dd>${lines(tool.text)}</dd>
      <dd class="pp-media">
        <button class="pp-photos" popovertarget="${id}" aria-label="${e(tool.name)} 사진 확대">${thumb}</button>
        <figure id="${id}" class="pp-zoom${tool.ids?" pp-id-zoom":""}" popover aria-label="${e(tool.name)}">
          <button popovertarget="${id}" popovertargetaction="hide" aria-label="사진 닫기">닫기 ×</button>
          <h3>${e(tool.name)}</h3><div class="pp-photos">${photos}</div>
          <figcaption>${e(tool.caption)}</figcaption>
        </figure>
      </dd></div>`;
  }).join('');
  return [
    {
      id: 'overview', label: '프로젝트 개요', eyebrow: 'PROJECT OVERVIEW',
      title: '대화가 바뀌어도 이어지는 개발 절차',
      body: `<p>${lines(p.overview)}</p>
        <p>그래서 작업을 맡기고, 이어받고, 다시 쓰는 기준을 정했습니다.</p>
        ${rows(p.decisions,'pp-decisions')}`,
    },
    {
      id: 'workflow', label: '제작 과정', eyebrow: 'PRODUCTION WORKFLOW',
      title: '게임 리뷰에서 작품별 Unity 프로젝트까지',
      body: `${sequence('게임 제작 흐름',p.flow)}
        ${rows(p.workflow,'pp-production')}
        <div class="case-links">${ext(p.blog,'게임 리뷰 블로그 보기','small-link')}${ext(wiki+"Production-Workflow","게임 제작 흐름 자세히 보기","small-link")}</div>
        ${sequence('병행 작업 | 캐릭터 에셋 제작',p.assetFlow)}
        <p>${lines(p.assets)}</p>`,
    },
    {
      id: 'contributions', label: '담당 작업', eyebrow: 'MY CONTRIBUTIONS',
      title: 'Codex에 맡기는 일과 직접 결정하는 일',
      body: `<p>작은 수정은 한 대화에서 마칩니다.<br>여러 시스템이 얽힌 기능은 구현에 참여하지 않은 QA 에이전트가 먼저 요청과 실행 기록을 확인합니다. 이후 구현 담당자의 보고와 대조합니다.</p>
        <figure class="pp-roles" aria-label="한 기능을 검토하는 과정">
          <div class="pp-gate"><strong>개발자</strong>목표, 수정 권한, 완료 조건 지정</div>
          <div class="pp-fork" aria-hidden="true"></div>
          <dl>${p.roles.map(([role,job])=>`<div><dt>${e(role)}</dt><dd>${e(job)}</dd></div>`).join('')}</dl>
          <div class="pp-fork" aria-hidden="true"></div>
          <div class="pp-gate"><strong>개발자</strong>결과 대조, 직접 플레이 후 채택 여부 결정</div>
        </figure>
        <p>직접 개발하는 작품에서는 제가 C# 코드와 씬을 구현합니다.<br>Codex에는 읽기 전용 검토와 테스트 제안만 맡깁니다.</p>
        <h3 class="pp-subhead">프로젝트마다 Codex 스킬을 나눈 이유</h3>
        <p>리뷰를 쓸 때는 출처를, Unity에서 기능을 만들 때는 실제 동작을 확인해야 합니다.<br>작업을 맡길 때마다 이 기준을 다시 설명하지 않도록 반복 절차를 스킬로 묶었습니다.</p>
        <p>변경 사항 점검과 작업 인계는 공통으로 두고, 각 프로젝트에는 필요한 스킬만 추가했습니다.</p>
        ${rows(p.projectSkills,'pp-skills')}
        <div class="case-links">${ext(wiki+'AI-Collaboration','AI 역할 분담과 검토 절차 보기','small-link')}</div>`,
    },
    {
      id: 'systems', label: '핵심 시스템', eyebrow: 'CORE SYSTEMS',
      title: '여러 게임에 공통으로 쓰는 네 가지 시스템',
      body: `<dl class="pp-systems">${p.systems.map(([name, text], i) =>
        `<div><dt><span>0${i+1}</span>${e(name)}</dt><dd>${lines(text)}</dd></div>`).join('')}</dl>
        <h3 class="pp-subhead">공용 에디터 도구로 줄인 반복 작업</h3>
        <p>햄포차에서 만든 Unity 에디터 기능을 공용 도구로 분리했습니다.<br>새 게임에서는 필요한 도구만 골라 대상과 설정을 바꿔 씁니다.</p>
        <small class="pp-hint">햄포차 실제 화면 - 사진을 누르면 확대됩니다.</small>
        <dl class="pp-rows pp-tools">${editorTools}</dl>
        <div class="case-links">${ext(wiki+'Unity-Editor-Tools','공용 에디터 도구와 시험 결과 보기','small-link')}</div>
        <h3 class="pp-subhead">팀 프로젝트로 확장할 때</h3><p>${lines(p.outlook)}</p>`,
    },
    {
      id: 'resources', label: '교육 및 자료', eyebrow: 'PROJECT RESOURCES',
      title: 'OpenAI Academy | Codex Pathway',
      body: `<p>개발과 작업 인계를 효율적으로 관리하기 위해 Codex 트랙을 수료했습니다.</p>
        <ol class="pp-courses">${pathway.courses.map(([title, date, summary]) =>
          `<li><h3 lang="en">${e(title)}</h3><p><time datetime="${e(date.replaceAll('.','-'))}">${e(date)} 수료</time> - ${e(summary)}</p></li>`).join('')}</ol>
        <div class="resource-list">${ext(pathway.url,'Build with AI - Codex Pathway 수료증 보기','resource-link')}</div>`,
    },
  ];
}
