// 게임 상세와 같은 목차, 섹션, 하단 탐색을 사용하고 본문만 구성합니다.
export function pipelineSections(p, pathway, { e, ext, lines }) {
  const rows = (pairs, cls) => `<dl class="pp-rows ${cls}">${pairs.map(([term, text]) =>
    `<div><dt>${e(term)}</dt><dd>${lines(text)}</dd></div>`).join('')}</dl>`;
  const sequence = (caption, steps) => `<figure class="pp-flow">
    <figcaption>${e(caption)}</figcaption>
    <ol>${steps.map(step => `<li>${e(step)}</li>`).join('')}</ol>
  </figure>`;
  const cases = p.cases.map(item => `<article class="pp-case">
    <div class="pp-label">${e(item.label)}</div>
    <h3>${e(item.title)}</h3>
    <p>${lines(item.question)}</p>
    <dl class="pp-compare">${item.comparison.map(([label, detail, result]) =>
      `<div><dt>${e(label)}</dt><dd>${e(detail)}</dd><dd>${e(result)}</dd></div>`).join('')}</dl>
    <p class="pp-verdict">${lines(item.decision)}</p>
    ${item.note ? `<small>${e(item.note)}</small>` : ''}
  </article>`).join('');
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
        <div class="case-links">${ext(p.blog,'게임 리뷰 블로그 보기','small-link')}</div>
        ${sequence('병행 작업 | 캐릭터 에셋 제작',p.assetFlow)}
        <p>${lines(p.assets)}</p>`,
    },
    {
      id: 'contributions', label: '담당 작업', eyebrow: 'MY CONTRIBUTIONS',
      title: 'Codex에 맡기는 일과 직접 결정하는 일',
      body: `<p>작은 수정은 한 대화에서 마칩니다.<br>기획과 실제 동작을 대조할 때는 Codex에 세 가지 검토 역할을 맡깁니다.</p>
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
        ${rows(p.projectSkills,'pp-skills')}`,
    },
    {
      id: 'systems', label: '핵심 시스템', eyebrow: 'CORE SYSTEMS',
      title: '여러 게임에 공통으로 쓰는 네 가지 시스템',
      body: `<dl class="pp-systems">${p.systems.map(([name, text], i) =>
        `<div><dt><span>0${i+1}</span>${e(name)}</dt><dd>${lines(text)}</dd></div>`).join('')}</dl>
        <h3 class="pp-subhead">공용 에디터 도구로 줄인 반복 작업</h3>
        <p>햄포차에서 만든 도구를 따로 관리하고 새 게임에 필요한 기능만 골라 씁니다.</p>
        ${rows(p.tools,'pp-tools')}`,
    },
    {
      id: 'problem-solving', label: '개발과 문제 해결', eyebrow: 'DEVELOPMENT & PROBLEM SOLVING',
      title: '기획 변경, 중복 배치, 작업 중단에 대응한 방법',
      body: `${cases}<h3 class="pp-subhead">팀 프로젝트로 확장할 때</h3><p>${lines(p.outlook)}</p>`,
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
