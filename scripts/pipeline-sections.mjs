// 게임 상세와 같은 목차, 섹션, 하단 탐색을 사용하고 본문만 구성합니다.
export function pipelineSections(p, pathway, { e, ext, lines }) {
  const rows = (pairs, cls) => `<dl class="pp-rows ${cls}">${pairs.map(([term, text]) =>
    `<div><dt>${e(term)}</dt><dd>${lines(text)}</dd></div>`).join('')}</dl>`;
  const sequence = (caption, steps) => `<figure class="pp-flow">
    <figcaption>${e(caption)}</figcaption>
    <ol>${steps.map(step => `<li>${e(step)}</li>`).join('')}</ol>
  </figure>`;
  const wiki = (path, label, cls='small-link') => ext(p.wiki + path, e(label), cls, cls === 'small-link');
  const dimensions = {
    'camera-preview': [1920,1080],
    'truck-before': [512,512], 'truck-after': [512,512],
    covered: [1008,720], fade: [1008,720], grid: [810,615], shadow: [966,700],
  };
  const editorTools = p.tools.map(tool=>{
    const id = 'tool-photo-'+tool.anchor;
    const photos = tool.pictures.map(([file,label]) =>
      `<span><img src="../../assets/media/pipeline/${e(file)}.png" alt="${e(tool.name)} - ${e(label)}" width="${dimensions[file][0]}" height="${dimensions[file][1]}" loading="lazy">${tool.pictures.length>1?`<span>${e(label)}</span>`:''}</span>`
    ).join('');
    return `<div><dt>${wiki('Unity-Editor-Tools#'+tool.anchor,tool.name,'pp-doc')}</dt><dd>${lines(tool.text)}${tool.caseId ? `<br><a class="small-link" href="#${e(tool.caseId)}">그림자 변경 검증 보기 <span aria-hidden="true">↓</span></a>` : ""}</dd>
      <dd class="pp-media">
        <button class="pp-photos" popovertarget="${id}" aria-label="${e(tool.name)} 확대">${photos}</button>
        <figure id="${id}" class="pp-zoom" popover aria-label="${e(tool.name)}">
          <button popovertarget="${id}" popovertargetaction="hide" aria-label="닫기">닫기 ×</button>
          <h3>${e(tool.name)}</h3><div class="pp-photos">${photos}</div>
          <figcaption>${lines(tool.caption)}</figcaption>
        </figure>
      </dd></div>`;
  }).join('');
  const systems = p.systems.map(([name,text],i)=>{
    return `<div><dt><span>0${i+1}</span>${e(name)}</dt><dd>${lines(text)}</dd></div>`;
  }).join('');
  const cases = p.cases.map(item=>`<article class="pp-case" id="${e(item.id)}">
    <div class="pp-label">${e(item.label)}</div>
    <h3>${e(item.title)}</h3>
    ${Array.isArray(item.issue) ? item.issue.map(text => `<p>${e(text)}</p>`).join('') : `<p>${lines(item.issue)}</p>`}
    <dl class="pp-compare">${item.compare.map(([step,action,outcome])=>
      `<div><dt>${e(step)}</dt><dd>${e(action)}</dd><dd>${e(outcome)}</dd></div>`).join('')}</dl>
    <p>${item.review ? e(item.result) : lines(item.result)}</p>${item.review ? `
    <p class="qa-role"><strong>${e(item.review[0])}</strong></p>${item.review.slice(1).map(text => `<p class="qa-step">${e(text)}</p>`).join('')}` : ''}
    <small><strong>${e(item.scope)}</strong>${item.review ? '　' : ' - '}${e(item.environment).replaceAll('\n','<br>')}</small>${item.wiki ? `<div class="case-links">${wiki(item.wiki,"공용 PoC 시험 기록 보기")}</div>` : ""}
  </article>`).join('');
  return [
    {
      id:'overview', label:'프로젝트 개요', eyebrow:'PROJECT OVERVIEW',
      title:p.heading,
      body:`${p.overview.map(text=>`<p>${lines(text)}</p>`).join('')}
        ${rows(p.decisions,'pp-decisions')}`,

    },
    {
      id:'workflow', label:'제작 과정', eyebrow:'PRODUCTION WORKFLOW',
      title:'게임 리뷰에서 작품별 Unity 프로젝트까지',
      body:`${sequence('게임 제작 흐름',p.flow)}
        ${rows(p.workflow,'pp-production')}
        <div class="case-links">${ext(p.blog,'게임 리뷰 블로그 보기','small-link')}${ext(p.wiki+"Production-Workflow","게임 제작 흐름 자세히 보기","small-link")}</div>
        ${sequence('병행 작업 | 캐릭터 에셋 제작',p.assetFlow)}
        <p>${lines(p.assets)}</p>
        <p>UI, 시각 효과, 배경음악과 효과음도 버전별로 관리합니다.<br>아이템을 얻을 때 화면과 소리가 어울리는지는 직접 플레이하며 확인할 예정입니다.</p>`,
    },
    {
      id:'contributions', label:'담당 작업', eyebrow:'MY CONTRIBUTIONS',
      title:'Codex에 맡기는 일과 직접 결정하는 일',
      body:`<p>${lines(p.assignment)}</p>
        <figure class="pp-roles" aria-label="한 기능을 검토하는 과정">
          <div class="pp-gate"><strong>개발자</strong>${e(p.roles[0][1])}</div>
          <div class="pp-fork" aria-hidden="true"></div>
          <dl>${p.roles.slice(1,-1).map(([role,job])=>`<div><dt>${e(role)}</dt><dd>${e(job)}</dd></div>`).join('')}</dl>
          <div class="pp-fork" aria-hidden="true"></div>
          <div class="pp-gate"><strong>개발자</strong>${e(p.roles[4][1])}</div>
        </figure>
        <p>${lines(p.direct)}</p>
        <p>${lines(p.qa)}</p>
        <h3 class="pp-subhead">프로젝트마다 Codex 스킬을 나눈 이유</h3>
        <p>리뷰를 쓸 때는 출처를, Unity에서 기능을 만들 때는 실제 동작을 확인해야 합니다.<br>작업을 맡길 때마다 이 기준을 다시 설명하지 않도록 반복 절차를 스킬로 묶었습니다.</p>
        <p>변경 사항 점검과 작업 인계는 공통으로 두고, 각 프로젝트에는 필요한 스킬만 추가했습니다.</p>
        ${rows(p.projectSkills,'pp-skills')}
        <div class="case-links">${wiki('AI-Collaboration','AI 역할 분담과 검토 절차 보기')}</div>`,
    },
    {
      id:'systems', label:'핵심 시스템', eyebrow:'CORE SYSTEMS',
      title:'여러 게임에 공통으로 쓰는 여섯 가지 시스템',
      body:`<dl class="pp-systems">${systems}</dl>
        <h3 class="pp-subhead">공용 에디터 도구로 줄인 반복 작업</h3>
        <p>${lines(p.toolOrigin)}</p>
        <small class="pp-hint">도구 이름을 누르면 설명을, 사진을 누르면 확대 화면을 볼 수 있습니다.</small>
        <dl class="pp-rows pp-tools">${editorTools}</dl>
        <h3 class="pp-subhead">공용 도구 확장</h3>
        ${rows(p.extensions,'pp-extensions')}
        <small class="pp-hint">공용 도구 확장 - 검증 자료 연결 예정</small>`,
    },
    {
      id:'problem-solving', label:'개발과 문제 해결', eyebrow:'DEVELOPMENT & PROBLEM SOLVING',
      title:'Codex와 작업을 나누고 결과를 확인하는 방법',
      body:`<p>기능을 나눠 만들 때는 누가 어떤 파일을 수정할지 정합니다.<br>구현 후에는 게임별로 동작을 확인하고 다음 작업에 필요한 테스트 기록을 남깁니다.</p>
        ${cases}
        <small class="pp-hint">병렬 작업과 모의 인계 - 검증 자료 연결 예정</small>
        <h3 class="pp-subhead">팀 프로젝트로 확장할 때</h3>
        <p>개발 초기에는 기본 동작을, 본 개발에서는 수정한 기능과 연결된 동작까지 확인합니다.<br>출시 준비 단계에는 공용 코드나 프로젝트 구조를 바꿀 때 별도 승인을 받도록 설계했습니다.</p>
        <p>모의 시험에서는 필수 검사나 기기별 확인 기록이 빠지면 승인을 보류하고, 수정 후에도 같은 검사에 실패하면 작업을 중단하는 절차를 확인했습니다.</p>
        <p>실제 팀에서는 AI 사용 권한과 코드 리뷰 절차에 맞춰 한 기능부터 적용할 계획입니다.<br>같은 문제가 다시 발생한 횟수와 재검수 시간을 적용 전후로 비교할 예정입니다.</p>`,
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
