import { site } from './portfolio.mjs';

export const pathway = {
  title: 'OpenAI Academy',
  type: '교육 수료',
  time: '2026.12.12',
  summary: 'Build with AI - Codex Pathway 수료',
  url: 'https://oaiacademy.credential.net/4f9a2788-a271-4d18-aa24-e113ba09553d#acc.cxQ8UmaC',
  courses: [
    ['Get Started with Codex', '2026.12.10', '코드 구조 파악, 버그 수정, 기능 구현'],
    ['Extend Codex Workflows', '2026.12.11', '프로젝트별 Codex 설정과 반복 작업 자동화'],
    ['Scale Codex Across Teams and Systems', '2026.12.12', '팀과 시스템 간 작업 조율, 권한 설정과 검토'],
  ],
};

export const pipeline = {
  id: '04',
  screenshots: [],
  slug: 'game-production-pipeline',
  title: '게임 제작 파이프라인',
  subtitle: 'Game Production Pipeline',
  description: 'Codex와 기획, 구현, 검증을 나눠 진행하고 Unity에서 직접 플레이해 채택할 기능을 정합니다. 반복 작업은 공용 도구로 만들어 다음 게임에도 적용합니다.',
  genre: 'AI 협업 | 개발 자동화',
  platform: 'Windows | Unity Editor',
  developmentPeriod: '2026.12',
  teamSize: '1명 | 개인 프로젝트',
  role: '구조 설계 | AI 협업 관리 | Unity 검증',
  engine: 'Unity 2022.3.62f3',
  language: 'C#',
  additionalTechnologies: ['Codex'],
  status: '개발 이력',
  statusKind: 'history',
  thumbnail: 'assets/images/game-production-pipeline.svg',
  thumbnailAlt: '제작과 검증 경로를 연결한 게임 제작 파이프라인 아이콘',
  overview: '햄포차를 만들 때 기능마다 별도 대화에서 Codex와 작업했습니다. 대화를 옮길 때마다 결정한 규칙과 남은 테스트를 다시 찾아야 했습니다.',
  decisions: [
    ['작업을 맡길 때', '목표, 수정 범위, 완료 조건을 먼저 지정'],
    ['다시 시작할 때', '변경 파일과 테스트 결과를 대조해 남은 작업부터 재개'],
    ['새 게임을 만들 때', '이전 작품에서 만든 도구와 검증 절차를 골라 적용'],
  ],
  flow: ['리뷰와 조사', '초기 기획', 'Unity PoC', '확장 기획', '본 제작'],
  workflow: [
    ['리뷰 데이터', '게임 구조와 콘텐츠, 재미를 느낀 순간을 기록합니다. 수익 모델과 이용자 평가를 분석해 블로그에 리뷰를 씁니다. 시장 조사와 아이디어도 출처별로 정리합니다.'],
    ['PoC 검증', '“언제 어떤 지점에서 더 재미있을까?”처럼 검증할 질문을 정합니다. 공용 Unity 프로젝트에서 게임별로 한 판을 구현합니다. 자동 시험으로 규칙을 확인하고 직접 플레이해 본 제작 여부를 정합니다.'],
    ['작품별 개발', '채택한 규칙을 데이터, UI 상태, 예외 처리와 테스트 조건으로 나눕니다. 별도 Unity 프로젝트에서 첫 콘텐츠를 만들고 변경한 규칙을 다시 시험합니다.'],
  ],
  blog: site.blog,
  assetFlow: ['ChatGPT 설정화', 'Blender 모델링', 'Unity 프리팹'],
  assets: '캐릭터는 기획과 병행해 제작합니다. 설정화의 비율과 색상을 기준으로 메시를 만들고 Unity에서 머티리얼을 적용합니다. 일곱 방향의 프리뷰로 외형을 비교합니다.',
  roles: [
    ['기획', '제안과 확정 규칙 구분'],
    ['개발', '실제 코드와 연결 상태 확인'],
    ['QA', '테스트에서 빠진 조건 확인'],
  ],
  projectSkills: [
    ['파이프라인 총괄', '프로젝트별 역할 배정, 스킬 누락과 배포 상태 점검'],
    ['게임 리뷰', '플레이 기록과 조사 출처 대조, 블로그 원고 작성과 검수'],
    ['게임 기획', '핵심 선택과 한 판의 흐름 설계, 검증 조건 정리'],
    ['Unity PoC', '시제품 구현, 자동 플레이와 회귀 검사, 빌드 실행'],
    ['캐릭터 에셋', '설정화와 모델의 일관성 검수, Unity 등록 전 확인'],
    ['공용 에셋', 'UI, 시각 효과, 배경음악과 효과음의 제작 요청과 검수 기준 관리'],
    ['에디터 도구', '기존 기능 검색, 재사용할 도구 선택과 패키지 제작'],
  ],
  systems: [
    ['프로젝트 연동', '선별한 리뷰와 조사 자료를 기획에 넘깁니다. 블로그 운영과 캐릭터 제작은 각각 독립적으로 진행합니다.'],
    ['AI 작업 배정', '총괄 에이전트가 선행 작업과 수정 권한을 확인합니다. 서로 독립적인 조사만 동시에 진행합니다.'],
    ['검증과 인계', '작품별로 시험한 버전과 실행 결과를 기록합니다. 다음 담당자는 미검증 항목부터 확인합니다.'],
    ['공용 도구 관리', '게임마다 다른 데이터와 프리팹은 각 작품에서 지정합니다. 공용 도구를 갱신해도 기존 게임에는 선택한 버전만 적용합니다.'],
  ],
  tools: [
    {
      name:'색상과 카툰화 일관성 적용',
      text:'같은 포차 모델을 같은 각도에서 비교합니다. 차체와 차양의 색감, 명암과 외곽선을 맞춥니다.',
      pictures:[['truck-before','적용 전'],['truck-after','적용 후']],
      caption:'햄포차의 도넛 포차를 Unity에서 같은 조명으로 촬영했습니다. 차양과 차체의 경계, 지붕 위 도넛의 명암을 비교할 수 있습니다.'
    },
    {
      name:'저장 ID', ids:['1ce34696','aac12193'],
      text:'나무를 복제하면 저장 ID도 복사됩니다. 원본은 그대로 두고 선택한 사본에만 새 ID를 발급합니다.',
      pictures:[['id-before','복제 직후'],['id-after','사본에 새 ID 발급 후']],
      caption:'햄포차 숲의 Tree07을 복제해 시험했습니다. 원본 ID는 그대로이고 복제본 ID만 바뀌어 두 나무의 상태를 따로 저장할 수 있습니다.'
    },
    {
      name:'격자 배치',
      text:'가구의 크기와 바닥 기준점을 등록합니다. 책상을 옮기면 놓을 자리가 격자에 표시됩니다.',
      pictures:[['grid','집 안에서 흰 책상을 옮기는 장면']],
      caption:'책상을 들어 옮길 때 바닥에 표시되는 초록색 칸은 책상이 차지할 자리입니다.'
    },
    {
      name:'카메라 페이드',
      text:'시야를 가릴 수 있는 소품을 등록합니다. 햄스터가 나무 뒤에 서면 나무가 반투명해집니다.',
      pictures:[['covered','나무 앞'],['fade','나무 뒤']],
      caption:'햄포차 여름 숲에서 햄스터의 위치에 따라 나무의 투명도가 달라지는 모습입니다.'
    },
    {
      name:'소품 그림자',
      text:'수정한 소품의 그림자만 다시 굽습니다. 주변 소품의 그림자는 그대로 유지합니다.',
      pictures:[['shadow','포차와 야외 테이블, 화로 아래의 그림자']],
      caption:'햄포차 영업장의 포차, 테이블, 화로 아래에 드리운 그림자입니다. 별도 공용 도구 시험에서는 한 대상의 그림자를 다시 구운 뒤 다른 일곱 개가 유지되는지 확인했습니다.'
    }
  ],
  outlook: '현재 개인 프로젝트에서 사용하고 있습니다. 팀과 사내 환경은 가상 자료로만 시험했습니다. 실제 도입 시에는 허용된 AI 도구와 코드 리뷰 절차에 맞춰 한 기능부터 적용할 계획입니다.',
};

export const pipelineExperience = {
  time: pipeline.developmentPeriod,
  title: pipeline.title,
  type: '개인 개발 | 구조 설계',
  summary: '프로젝트별 AI 작업 배정과 검증 절차 설계, 공용 에디터 도구로 반복 작업 자동화.',
  slug: pipeline.slug,
};
