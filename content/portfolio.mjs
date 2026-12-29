export const site = {
  "name": "김명준",
  "englishName": "Myoungjoon Kim",
  "role": "Game Client Developer",
  "birthDate": "1996.09.16",
  "portrait": "assets/images/profile.png",
  "portraitPlaceholder": false,
  "portraitAlt": "김명준 프로필 사진",
  "email": "xxmj96@gmail.com",
  "github": "https://github.com/mjoon31",
  "blog": "https://mjoon31.tistory.com",
  "youtube": "https://www.youtube.com/@hipebbles",
  "url": "https://mjoon31.github.io/mjoon31/",
  "verifiedOn": "2026-11-06",
  "introduction": "Unity와 C#으로 모바일 게임 두 편을 개발하고 햄포차를 Google Play에 출시한 신입 클라이언트 개발자입니다.",
  "introductionDetails": [
    "현재는 2인 팀에서 협동 게임의 Unity 클라이언트와 Steam P2P 연동, 캐릭터 동기화를 담당합니다.",
    "반복 작업은 Unity 에디터 도구로 자동화하고, AI와 함께 구현한 기능은 직접 플레이하며 의도한 대로 동작하는지 검증합니다."
  ],
  "approach": "문제를 분석하고, 직접 구현하고, 검증하며 개선합니다. AI를 학습과 개발의 협업 도구로 활용하며 코드의 동작과 개선 이유를 이해하는 데 집중합니다.",
  "source": "https://github.com/mjoon31/mjoon31/blob/main/README.md"
};

export const projects = [
  {
    "id": "01",
    "cardTags": ["Solo", "ScriptableObject", "Object Pooling"],
    "resources": [{"src": "assets/resources/slime-raising/introduction.pdf", "label": "소개문서 PDF", "filename": "슬라임키우기_소개문서.pdf"}, {"src": "assets/resources/slime-raising/game-design.pdf", "label": "기획서 PDF", "filename": "슬라임키우기_기획서.pdf"}, {"src": "assets/resources/slime-raising/technical-development.pdf", "label": "기술개발문서 PDF", "filename": "슬라임키우기_기술개발문서.pdf"}, {"src": "assets/resources/slime-raising/data-tables.pdf", "label": "데이터테이블 PDF", "filename": "슬라임키우기_데이터테이블.pdf"}, {"src": "assets/resources/slime-raising/gameplay.mp4", "label": "플레이 영상 MP4", "filename": "슬라임키우기_플레이영상.mp4"}],
    "fullVideo": {"src":"assets/resources/slime-raising/gameplay.mp4","poster":"assets/resources/slime-raising/gameplay-poster.jpg"},
    "slug": "slime-raising",
    "title": "슬라임키우기",
    "subtitle": "Slime Raising",
    "cardSubtitle": "Slime Raising",
    "genre": "2D 액션 로그라이크 RPG",
    "platform": "Android",
    "engine": "Unity 2022.3.60f1",
    "language": "C#",
    "developmentPeriod": "2026.03.18 ~ 2026.09.30",
    "teamSize": "개인 프로젝트",
    "cardTeamSize": "1인 개발 | 기획과 클라이언트 직접 구현",
    "role": "기획 | 클라이언트 개발",
    "status": "개발 이력",
    "statusKind": "history",
    "statusNote": "핵심 시스템 구현 이력을 소개합니다. 스토어 출시 여부와 배포 빌드는 아직 확인되지 않았습니다.",
    "thumbnail": "assets/media/slime-raising/app-icon.png",
    "thumbnailAlt": "슬라임키우기 앱 아이콘",
    "placeholder": false,
    "screenshots": [],
    "cardDescription": "전투와 스킬 조합, 영구 성장을 연결한 Android 액션 로그라이크.",
    "description": "몬스터를 처치하고, 스킬을 조합하고, 더 강한 슬라임으로 성장합니다. 매번의 전투와 영구 성장을 연결한 모바일 로그라이크 RPG입니다.",
    "overview": "지속적으로 등장하는 몬스터를 처치해 경험치를 얻고, 무작위로 제공되는 스킬과 능력을 조합합니다. 전투가 끝나면 처치한 몬스터 수에 따라 골드와 유저 경험치를 얻습니다.\n로비에서 골드로 강화한 능력은 다음 전투에도 적용됩니다.",
    "features": [
      "몬스터 처치와 경험치 획득",
      "레벨업에 따른 스킬, 패시브 선택",
      "웨이브, 라운드, 이벤트, 보스 전투",
      "보상과 영구 능력 강화"
    ],
    "technologies": [
      "Unity",
      "C#",
      "Visual Studio"
    ],
    "tags": [],
    "githubUrl": "https://github.com/mjoon31/slime-raising",
    "gameplayVideoUrl": null,
    "downloadUrl": null,
    "contributionsTitle": "기획부터 핵심 플레이 흐름까지",
    "contributionsNote": "기획부터 게임플레이 시스템까지 단독으로 개발했습니다.",
    "contributions": [
      {
        "title": "캐릭터와 전투",
        "text": "플레이어 조작, 공격과 피격 처리, 몬스터 AI를 구현했습니다.",
        "stage": "구현 이력"
      },
      {
        "title": "스킬과 성장",
        "text": "레벨이 오르면 전투가 잠시 멈추고, 최대 세 개의 후보 중 하나를 고릅니다.\n새 스킬을 익히거나 쓰던 스킬을 강화할 수 있고, 전투 레벨 6부터는 패시브 능력도 후보에 포함됩니다.",
        "stage": "구현 이력"
      },
      {
        "title": "게임 진행",
        "links": [["전투 진행과 성장 구조","https://github.com/mjoon31/slime-raising/wiki/02-Core-Loop"]],
        "text": "웨이브와 보스 전투 사이에 비석 미션을 넣었습니다.\n전투 중 활성화된 비석을 제한 시간 안에 파괴하면 이벤트 스킬이 발동합니다.",
        "stage": "구현 이력"
      },
      {
        "title": "사용자 경험과 데이터",
        "text": "UI 애니메이션, 사운드 설정, 한국어와 영어 로컬라이제이션, 사용자 정보 저장을 구현했습니다.",
        "stage": "구현 이력"
      }
    ],
    "systems": [
      {
        "title": "기능별 시스템 분리",
        "text": "캐릭터, 전투, 스킬, 게임 진행을 기능별로 나눠 유지보수를 고려했습니다."
      },
      {
        "title": "ScriptableObject 기반 데이터",
        "text": "스킬이 레벨마다 어떻게 달라지는지 데이터로 설정했습니다.\n예를 들어 전기 구체는 레벨이 오를수록 개수가 늘어나고 타격 간격이 짧아집니다."
      },
      {
        "title": "오브젝트 풀링",
        "links": [["몬스터, 경험치 잼, 피해량 표시의 풀링 구조","https://github.com/mjoon31/slime-raising/wiki/12-Memory-and-Pooling"]],
        "text": "몬스터는 ID별 풀에서, 경험치 잼은 종류별 큐에서 재사용합니다. 마지막 몬스터를 반환한 다음 프레임에 풀을 정리해 두 작업이 겹치지 않도록 했습니다.\n피해량을 표시하는 텍스트도 회수해 다음 타격에 다시 사용합니다."
      }
    ],
    "architectureLabel": "플레이 흐름",
    "flow": [
      "로비",
      "전투와 스킬 선택",
      "승리 또는 패배",
      "능력 강화",
      "다음 전투"
    ],
    "problem": {
      "title": "첫 실행의 로딩 씬 진입 수정",
      "cases": [
        {
          "title": "첫 실행에서 로딩 화면을 건너뛰는 문제",
          "context": "첫 설치 후 전투에 들어가면 로딩 화면을 건너뛰는 문제가 있었습니다.",
          "approach": "로딩 코루틴에서 번역 초기화와 팁 준비를 기다리고, 비동기 로드가 준비된 뒤 전투 씬을 열도록 바꿨습니다.",
          "links": [
            [
              "첫 실행 이슈",
              "https://github.com/mjoon31/slime-raising/issues/4"
            ],
            [
              "씬 진입 순서 수정 커밋",
              "https://github.com/mjoon31/slime-raising/commit/cb94828abd37adfc49d1c7e11b77d157d4ae0343"
            ]
          ]
        }
      ]
    },
    "testing": {
      "summary": "씬 진입 수정은 이슈와 커밋에서, 풀 정리 순서는 공개 코드에서 확인할 수 있습니다. 기기별 재검사와 성능 측정 결과는 공개 기록에 없습니다.",
      "items": [
        "기능별 검증 기록과 재현 조건 정리",
        "Android 실기기 플레이 영상과 화면 추가",
        "출시 및 다운로드 상태 확인"
      ],
      "label": "커밋과 정적 확인"
    },
    "sources": [
      {
        "label": "게임 개요, 구현 범위, 진행 흐름",
        "url": "https://github.com/mjoon31/slime-raising/blob/main/README.md"
      }
    ],
    "videos": [
      {
        "src": "assets/media/slime-raising/gameplay-1.mp4",
        "webSrc": "assets/media/slime-raising/gameplay-1-web.mp4",
        "poster": "assets/media/slime-raising/gameplay-1-poster.jpg",
        "title": "전투 장면"
      },
      {
        "src": "assets/media/slime-raising/gameplay-2.mp4",
        "webSrc": "assets/media/slime-raising/gameplay-2-web.mp4",
        "poster": "assets/media/slime-raising/gameplay-2-poster.jpg",
        "title": "미션 장면"
      },
      {
        "src": "assets/media/slime-raising/gameplay-3.mp4",
        "webSrc": "assets/media/slime-raising/gameplay-3-web.mp4",
        "poster": "assets/media/slime-raising/gameplay-3-poster.jpg",
        "title": "승리 장면"
      },
      {
        "src": "assets/media/slime-raising/gameplay-4.mp4",
        "webSrc": "assets/media/slime-raising/gameplay-4-web.mp4",
        "poster": "assets/media/slime-raising/gameplay-4-poster.jpg",
        "title": "성장 장면"
      }
    ],
    "cardArtwork": {
      "scene": "assets/media/slime-raising/screenshot-1.jpg",
      "screen": "assets/media/slime-raising/screenshot-2.jpg"
    }
  },
  {
    "id": "02",
    "resources": [
      {
        "src": "assets/resources/ham-pocha/introduction.pdf",
        "label": "소개문서 PDF",
        "filename": "햄포차_소개문서.pdf"
      },
      {
        "src": "assets/resources/ham-pocha/game-design.pdf",
        "label": "기획서 PDF",
        "filename": "햄포차_기획서.pdf"
      },
      {
        "src": "assets/resources/ham-pocha/technical-development.pdf",
        "label": "기술개발문서 PDF",
        "filename": "햄포차_기술개발문서.pdf"
      },
      {
        "src": "assets/resources/ham-pocha/data-tables.pdf",
        "label": "데이터테이블 PDF",
        "filename": "햄포차_데이터테이블.pdf"
      }
    ],
    "slug": "ham-pocha",
    "developmentFocus": [
      [
        "플레이 설계",
        "직접 모은 재료로 요리해 손님에게 파는 성취감을 주고 싶었습니다.\n비공개 플레이 테스트 의견을 반영해 영업 시작 시점을 자유롭게 정하고 손님의 주문을 직접 받도록 바꿨습니다."
      ],
      [
        "구현과 검수",
        "탐험과 영업, 수면을 직접 플레이한 뒤 본 제작을 결정했습니다.\n기능별 완료 조건을 정해 AI에 구현을 맡기고 Android 기기에서 조작과 진행 흐름을 확인했습니다."
      ]
    ],
    "title": "햄포차",
    "subtitle": "Ham Pocha",
    "cardSubtitle": "Ham Pocha",
    "genre": "캐주얼 | 경영 | 시뮬레이션",
    "cardGenre": "캐주얼 경영 시뮬레이션",
    "platform": "Android | 가로 화면 | 싱글 플레이",
    "engine": "Unity 2022.3.62f3",
    "language": "C#",
    "additionalTechnologies": [
      "Firebase",
      "URP"
    ],
    "developmentPeriod": "2026.11.05 ~ 2026.12.12\nGoogle Play 정식 출시",
    "teamSize": "개인 프로젝트 | AI 협업",
    "cardTeamSize": "1인 개발 | 게임 설계와 AI 협업 검수",
    "role": "게임 설계 | AI 작업 지시와 검수 | Android 실기기 테스트",
    "status": "정식 출시",
    "showDetailStatus": false,
    "statusKind": "progress",
    "thumbnail": "assets/media/ham-pocha/app-icon.png",
    "thumbnailAlt": "햄포차 앱 아이콘",
    "cardIllustration": "assets/media/ham-pocha/card-illustration.png",
    "placeholder": false,
    "screenshots": [
      {
        "src": "assets/media/ham-pocha/01_OpenForBusiness-dec12.png",
        "alt": "햄스터가 마을 포차에서 영업을 준비하는 화면",
        "caption": "포차 개점",
        "width": 1920,
        "height": 1080
      },
      {
        "src": "assets/media/ham-pocha/02_CookToOrder-dec12.png",
        "alt": "실내 조리대에서 음식 재료와 조리 진행을 확인하는 화면",
        "caption": "주문에 맞춰 조리",
        "width": 1920,
        "height": 1080
      },
      {
        "src": "assets/media/ham-pocha/03_ForestHarvest-dec12.png",
        "alt": "계절 숲에서 채집 대상을 찾아 재료를 모으는 화면",
        "caption": "숲에서 재료 수집",
        "width": 1920,
        "height": 1080
      },
      {
        "src": "assets/media/ham-pocha/04_NightHunt-dec12.png",
        "alt": "밤 숲에서 공격을 예고하는 몬스터와 햄스터가 마주한 화면",
        "caption": "야간 몬스터 사냥",
        "width": 1920,
        "height": 1080
      },
      {
        "src": "assets/media/ham-pocha/05_OutdoorGrill-dec12-v2.png",
        "alt": "야시장 화로와 꼬치 진열대, 테이블이 보이는 화면",
        "caption": "야시장 꼬치 조리",
        "width": 1920,
        "height": 1080
      },
      {
        "src": "assets/media/ham-pocha/06_HamsterWardrobe-dec12-v2.png",
        "alt": "전신거울 옷장에서 햄스터의 착용 모습을 확인하는 화면",
        "caption": "햄스터 외형 꾸미기",
        "width": 1920,
        "height": 1080
      },
      {
        "src": "assets/media/ham-pocha/07_HomeDecor-dec12.png",
        "alt": "햄스터의 집에서 가구를 배치하는 화면",
        "caption": "집 꾸미기",
        "width": 1920,
        "height": 1080
      },
      {
        "src": "assets/media/ham-pocha/08_RecipeGrowth-dec12.png",
        "alt": "성장 화면에서 음식을 강화하고 새 레시피를 확인하는 화면",
        "caption": "레시피 강화",
        "width": 1920,
        "height": 1080
      }
    ],
    "caseGroups": [
      {
        "title": "대표 사례",
        "cases": [
          {
            "title": "비공개 개발과 공개 동기화 설계",
            "links": [
              [
                "관련 작업 기록",
                "https://github.com/mjoon31/ham-pocha/wiki/AI-Automation"
              ]
            ],
            "paragraphs": [
              "개발은 비공개 저장소에서 진행하면서 공개할 코드와 기록을 선별해야 했습니다.",
              "두 저장소의 역할과 승인 절차를 정했습니다. 초기 구현을 검토한 뒤 원본 작업 단위와 메시지를 유지하도록 요청했고, AI가 동기화와 비교 검사를 구현했습니다.",
              "첫 실행 오류를 수정한 뒤 공개 dev에 반영한 31개 파일이 민감 정보를 가린 원본과 일치했습니다."
            ],
            "comparison": [
              [
                "기존 방식",
                "공개용 작업 기록을 따로 작성"
              ],
              [
                "직접 정한 기준",
                "승인한 파일과 원본 커밋 메시지를 함께 반영"
              ]
            ]
          },
          {
            "title": "프리팹 격자 등록을 한 번에 처리",
            "links": [
              [
                "관련 작업 기록",
                "https://github.com/mjoon31/ham-pocha/wiki/AI-Editor-Tools"
              ]
            ],
            "paragraphs": [
              "새 소품과 건물을 추가할 때마다 반복하던 등록 작업을 줄이기 위해 기존 도구를 확장하기로 했습니다.",
              "기존 등록 창과 사용 안내를 함께 갱신하도록 요청했습니다. AI는 점유 칸과 바닥 기준점 계산, 일괄 등록을 추가했습니다.",
              "집 입구 방향은 직접 지정할 때까지 등록을 보류합니다."
            ],
            "comparison": [
              [
                "기존 방식",
                "소품마다 격자 규격을 계산해 등록"
              ],
              [
                "직접 정한 기준",
                "점유 칸을 자동 계산하고 입구 방향은 직접 지정"
              ]
            ]
          },
          {
            "id": "token-handoff",
            "title": "토큰 기록을 보고 새 대화로 넘길 시점을 정한 방법",
            "paragraphs": [
              "햄포차의 HUD와 UI를 한 대화에서 계속 수정하면서, Codex가 한 번에 읽는 정보량이 얼마나 달라졌는지 확인했습니다. 작업이 끝난 뒤 같은 대화의 초반과 후반에서 모델 호출을 각각 20회씩 비교했습니다."
            ],
            "comparison": [
              [
                "같은 UI 대화의 초반 20회",
                "호출당 평균 입력 토큰",
                "약 8만 1,300개"
              ],
              [
                "같은 UI 대화의 후반 20회",
                "호출당 평균 입력 토큰",
                "약 42만 6,100개"
              ]
            ],
            "after": [
              "후반에는 모델이 한 번 호출될 때 처리한 입력량이 **초반의 약 5.2배**였습니다.\n사용자 요청 한 건에도 모델이 여러 번 호출될 수 있습니다.",
              "한 기능의 수정과 검수는 같은 대화에서 마치고, **다음 기능은 새 대화에서 시작했습니다.**",
              "새 대화에서 필요한 내용만 참고할 수 있도록 확정한 기준과 변경 파일, 검증 결과와 남은 확인 사항을 공용 메모에 남겼습니다.",
              "여러 기능을 동시에 수정할 때는 총괄 대화에서 우선순위와 작업 순서를 조율하고, 기능별 대화에서 구현과 검수를 진행했습니다."
            ],
            "summary": "기능별 대화의 입력량과 집계 기준 보기",
            "sample": "기능별 대화를 직접 나눈 경우와 총괄 대화에서 배분한 경우도 각각 대화 5개의 초반 100회씩 집계했습니다.",
            "table": {
              "caption": "대화 구간별 입력 토큰 비교",
              "headings": [
                "비교 구간",
                "모델 호출 수",
                "입력 토큰 합계",
                "호출당 평균 입력"
              ],
              "rows": [
                [
                  "긴 UI 대화 초반",
                  "20회",
                  "약 163만",
                  "8.13만"
                ],
                [
                  "같은 UI 대화 후반",
                  "20회",
                  "약 852만",
                  "42.61만"
                ],
                [
                  "직접 배분한 대화 5개 초반",
                  "100회",
                  "약 662만",
                  "6.62만"
                ],
                [
                  "총괄이 배분한 대화 5개 초반",
                  "100회",
                  "약 844만",
                  "8.44만"
                ]
              ]
            },
            "limits": "작업 내용과 진행 단계가 달라 세 방식의 효율을 직접 비교하기는 어렵습니다. 인계 기준을 바꾼 뒤의 비용과 시간 절감률은 측정하지 않았습니다.",
            "links": [
              [
                "토큰 집계와 대화 인계 기준",
                "https://github.com/mjoon31/ham-pocha/wiki/AI-Workflow#토큰-로그와-대화-인계"
              ]
            ]
          },
          {
            "id": "shadow-case",
            "comparisonAfter": 3,
            "title": "나무 그림자 수정이 몬스터에게까지 미친 영향",
            "paragraphs": [
              "햄포차 개발 초기에는 입력 토큰을 아끼려고 Codex의 대화 세션을 기능별로 나눴습니다.\n공용 메모에 각 기능의 구현 내용과 진행 상태를 기록해 각 세션이 참고하도록 했습니다.",
              "개발이 진행될수록 기능 간 의존성과 예외 처리가 늘어나면서 공용 메모만으로는 수정에 따른 영향 범위와 기존 기능의 유지 조건까지 관리하기 어려웠습니다.",
              "일부 나무의 그림자를 복구하는 과정에서 Codex가 공용 셰이더를 수정했고, 수정 대상이 아니었던 몬스터와 풀의 그림자까지 기존과 다른 형태로 표시됐습니다."
            ],
            "comparison": [
              [
                "첫 수정",
                "여러 오브젝트가 함께 사용하는",
                "그림자 셰이더의 마스크 처리 변경"
              ],
              [
                "재수정",
                "기존 공용 처리를 복원하고",
                "나무 그림자에만 보정 적용"
              ]
            ],
            "after": [
              "이후 다른 오브젝트의 그림자가 기존 형태를 유지하는지 숲 전체를 다시 검수했습니다.\n이러한 재수정과 검수가 반복되면서 개발 시간과 비용이 증가했습니다.",
              "다음 작품에서도 같은 문제가 반복되지 않도록 **변경 영향을 분석하고 AI의 수정 범위를 제한하는 게임 제작 파이프라인을 구축했습니다.** 기존 정상 상태를 기록하고 자동 회귀 시험과 화면 비교를 통해 수정 대상 외의 기능까지 유지되는지 확인하도록 설계했습니다."
            ],
            "links": [
              [
                "햄포차 그림자 오류와 해결 과정 보기",
                "https://github.com/mjoon31/ham-pocha/wiki/Tree-Shadow-Fix"
              ],
              [
                "파이프라인 검증 사례 보기",
                "../game-production-pipeline/#shadow-regression"
              ]
            ]
          }
        ]
      }
    ],
    "galleryTitle": "하이라이트 영상과 스크린샷",
    "highlightVideo": {
      "title": "45초 하이라이트",
      "src": "assets/media/ham-pocha/store-45sec-web-dec12.mp4",
      "poster": "assets/media/ham-pocha/store-45sec-full-frame-dec10.jpg"
    },
    "featureVideo": {
      "title": "플레이 소개 영상",
      "src": "assets/media/ham-pocha/overview-5min-web-dec12.mp4",
      "poster": "assets/media/ham-pocha/overview-5min-dec10.jpg"
    },
    "technicalVideo": {
      "title": "기술 설명 영상",
      "src": "assets/media/ham-pocha/techniques-5min-web-dec12.mp4",
      "poster": "assets/media/ham-pocha/techniques-5min-dec10.jpg"
    },
    "cardDescription": "숲에서 재료를 모으고, 직접 요리하고 서빙하며 나만의 포차를 키우는 3D 경영 게임.",
    "description": "햄스터가 숲에서 모은 재료로 음식을 만들고 손님에게 서빙하며 포차를 키우는 3D 경영 게임입니다.",
    "overview": "숲에서 구한 재료로 음식을 만들어 팔고, 번 골드와 경험치로 메뉴를 강화합니다.\n새로운 숲과 야시장을 열고, 직원을 고용하거나 양손으로 재료를 나르며 포차를 키웁니다.\n밤에는 재료를 더 찾아 나서거나 집에서 잠을 잘 수 있습니다.",
    "features": [],
    "gameplayContent": [
      {
        "screenshot": 2,
        "title": "계절 숲 탐험과 재료 수집",
        "text": "미니맵을 보며 계절마다 다른 재료를 찾습니다. 밤에는 몬스터가 공격하지만 낮보다 더 많은 재료를 얻을 수 있습니다."
      },
      {
        "screenshot": 1,
        "title": "실내 주문과 서빙",
        "text": "주문에 맞춰 음식을 조리하고 손님에게 건네거나 보관대에 둡니다. 양손을 해금하면 재료를 두 개씩 옮길 수 있습니다."
      },
      {
        "screenshot": 4,
        "title": "메뉴 강화와 야시장 영업",
        "text": "골드로 레시피를 강화하고 새 메뉴를 배웁니다. 화로에서 구운 꼬치가 진열되면 손님이 직접 구매해 테이블에서 식사합니다."
      },
      {
        "screenshot": 0,
        "title": "직원 고용과 포차 운영",
        "text": "직원을 고용해 주문과 조리, 서빙을 맡기고 함께 일할 수 있습니다. 판매 수익과 직원 수당은 마감 때 정산합니다."
      },
      {
        "screenshot": 6,
        "title": "마을 산책과 집 꾸미기",
        "text": "마을에서 포차와 숲을 오갑니다. 집에서는 가구를 배치하고 잠을 자며 피로를 회복합니다."
      },
      {
        "screenshot": 5,
        "title": "햄스터 외형 꾸미기",
        "text": "전신거울에서 스킨과 의상을 미리 착용해 보고 골드로 구매합니다. 같은 옷도 색상을 바꿔 입을 수 있습니다."
      }
    ],
    "technologies": [
      "Unity",
      "C#",
      "Visual Studio",
      "Firebase"
    ],
    "tags": [
      "Android",
      "개인 개발",
      "URP",
      "AI 협업",
      "Firebase"
    ],
    "githubUrl": "https://github.com/mjoon31/ham-pocha",
    "gameplayVideoUrl": null,
    "downloadUrl": null,
    "contributionsTitle": "AI 협업 과정과 주요 사례",
    "contributionsTocLabel": "AI 협업 과정과\n주요 사례",
    "contributionsNote": [
      [
        "직접 정한 기준",
        "게임 방향과 우선순위를 정하고 현재 동작, 변경 범위, 유지할 조건과 완료 기준을 전달했습니다."
      ],
      [
        "AI에 맡긴 작업",
        "구현 방법을 조사하고 대안을 제시하도록 했습니다. 방향을 정한 뒤 코드 구현과 검사를 맡겼습니다."
      ],
      [
        "플레이 검수",
        "직접 플레이한 결과로 다음 수정을 결정했습니다. 확정한 규칙은 공통 지침에 남기고 수정 내용과 재검증 범위는 이슈별로 기록했습니다."
      ]
    ],
    "contributions": [],
    "architectureLabel": "햄포차의 하루",
    "flow": [
      "숲에서 재료 수집",
      "재료 보관과 개점",
      "주문, 조리와 서빙",
      "마감과 정산",
      "성장과 영업 준비"
    ],
    "systems": [
      {
        "title": "씬 전환과 진행 상태 유지",
        "text": "Main 씬에 공통 시스템을 두고 영업 중에는 마을과 포차 실내를 함께 유지합니다.\n실내외를 오갈 때 카메라와 조작 대상만 바꿔 조리와 손님, 직원의 행동이 이어집니다.",
        "links": [
          [
            "씬을 유지하는 구조",
            "https://github.com/mjoon31/ham-pocha/wiki/System-Architecture"
          ],
          [
            "첫 영업일의 플레이 흐름",
            "https://github.com/mjoon31/ham-pocha/wiki/First-Business-Day"
          ]
        ],
        "flowTitle": "영업 중 실내외 이동",
        "steps": [
          "마을과 포차 실내 유지",
          "카메라와 조작 대상 전환",
          "조리와 주문 진행 유지"
        ]
      },
      {
        "title": "게임 시간과 영업 관리",
        "text": "공용 시계로 밤과 마감을 판단하고 조리대마다 남은 시간을 기록합니다.\n같은 날 다시 열어도 매출과 수당은 영업 회차별로 한 번만 정산합니다."
      },
      {
        "title": "레시피와 성장 데이터",
        "text": "재료와 조리 시간, 가격을 ScriptableObject로 관리합니다.\n조리 화면과 성장 화면이 같은 데이터를 참조하고 성장에 따라 메뉴와 시설을 엽니다."
      },
      {
        "title": "직원의 작업 판단",
        "text": "직원은 완성된 음식과 이어서 조리할 음식을 먼저 찾습니다.\n플레이어가 재료를 넣어 진행 중인 주문은 건드리지 않습니다."
      },
      {
        "title": "재료와 음식의 이동",
        "text": "직원은 보관대에서 부족한 재료만 냉장고에서 꺼냅니다.\n서빙할 때 주문과 음식의 ID를 비교해 정상 판매와 오배송을 구분합니다."
      },
      {
        "title": "숲 생성과 미니맵",
        "text": "난수 시드로 배치 후보를 만들고 점유한 칸은 제외합니다.\n공간이 부족하면 이전 배치를 복원하고 채집한 대상은 미니맵에서 지웁니다."
      },
      {
        "title": "가구 배치와 경로 탐색",
        "text": "가구를 회전한 뒤 점유할 칸을 검사합니다.\n너비 우선 탐색으로 입구와 침대까지 길이 이어져야 배치를 확정합니다."
      },
      {
        "title": "외형과 장착 관리",
        "text": "함께 착용할 수 없는 조합을 구분합니다.\n옷장 미리보기와 실제 플레이에 같은 착용 정보를 적용합니다."
      },
      {
        "title": "저장과 상태 복원",
        "text": "저장 ID로 대상을 찾아 주문과 채집 상태, 가구의 위치와 회전을 복원합니다.\n직원 상태와 정산, 구매와 착용 정보도 저장합니다."
      }
    ],
    "cardTags": [
      "Android",
      "AI",
      "URP",
      "Firebase"
    ],
    "systemsTitle": "시스템 구조",
    "storeUrl": "https://play.google.com/store/apps/details?id=com.mjoon31.hampocha",
    "sdk": {
      "title": "외부 SDK 연동",
      "flowTitle": "로그인과 이어하기",
      "steps": [
        "Google 로그인",
        "Firebase 계정 인증",
        "계정별 진행 정보 불러오기"
      ],
      "rows": [
        [
          "Firebase Authentication",
          "Google 로그인으로 받은 인증 정보를 Firebase에 전달해 유저 계정을 식별합니다."
        ],
        [
          "Cloud Firestore",
          "로컬 JSON 저장과 클라우드 데이터를 연결해 계정별로 진행 상황을 관리합니다."
        ],
        [
          "Google Mobile Ads",
          "보상형 광고를 연동하고 시청 결과에 따라 게임 안에서 보상을 지급합니다."
        ]
      ]
    }
  },
  {
    "id": "03",
    "cardTags": ["2인 팀", "3인 협동", "Steam", "NGO (Netcode for GameObjects)"],
    "additionalTechnologies": ["NGO (Netcode for GameObjects)", "Steam P2P", "Steamworks.NET"],
    "resources": [{"src": "assets/resources/house-haulers/development-plan.pdf", "label": "개발기획서 PDF", "filename": "하우스홀러스_기획서.pdf"}],
    "slug": "house-haulers",
    "title": "하우스 홀러스",
    "repositoryStatus": "공개 저장소 준비중",
    "subtitle": "House Haulers",
    "cardSubtitle": "House Haulers",
    "genre": "온라인 협동 생존 어드벤처",
    "platform": "PC | Steam",
    "engine": "Unity",
    "language": "C#",
    "developmentPeriod": "2026.10 기획 및 2인 검증 기록",
    "teamSize": "2명 | 팀 프로젝트",
    "cardTeamSize": "2인 팀 | 클라이언트와 네트워크",
    "role": "Unity 클라이언트 | Steam 연동 | NGO 동기화",
    "status": "개발 진행 중",
    "statusKind": "progress",
    "statusNote": "로비 연결과 캐릭터 동작은 2인으로 확인했습니다. 3인 원정 전체는 통합 검증 전입니다.",
    "thumbnail": "assets/images/house-placeholder.svg",
    "thumbnailAlt": "하우스 홀러스 임시 커버. 실제 게임 화면이 아닌 세 플레이어의 협동을 표현한 그래픽.",
    "placeholder": true,
    "screenshots": [],
    "cardDescription": "운전, 수리, 자원 수집으로 집을 함께 옮기는 3인 온라인 협동 게임.",
    "description": "세 명이 함께, 한 채의 집을 목적지까지. 기계 다리가 달린 집을 운전하고 수리하며 자원을 모으는 온라인 협동 게임을 개발하고 있습니다.",
    "overview": "세 명의 플레이어가 기계 다리가 달린 집을 함께 운반합니다. 운전, 수리, 자원 수집을 나눠 맡으며 목적지로 이동하는 협동 게임을 2인 팀으로 만들고 있습니다.",
    "features": [
      "3인 플레이어의 역할 분담과 협동",
      "집 운전, 수리, 상태 관리",
      "상호작용과 도구 활용",
      "온라인 통신과 음성 소통 목표"
    ],
    "technologies": [
      "Unity",
      "C#",
      "Visual Studio"
    ],
    "tags": [],
    "githubUrl": null,
    "gameplayVideoUrl": null,
    "downloadUrl": null,
    "contributionsTitle": "협동 플레이를 위한 담당 영역과 목표",
    "contributionsNote": "Unity 클라이언트, Steam 연동, NGO 동기화를 담당합니다. 팀원은 백엔드와 영구 데이터 저장을 담당합니다. Spring Boot API와 PostgreSQL은 개발자 개인 Synology NAS에서 운영할 계획이며, API 명세와 통합 검증은 함께 진행합니다.",
    "contributions": [
      {
        "title": "캐릭터와 상호작용",
        "text": "2026.10.22 두 명이 접속해 다른 사람이 고른 외형의 중복 선택이 차단되고, 이동과 점프, 애니메이션 동작과 전환이 이어지는 것을 확인했습니다.",
        "stage": "2인 검증"
      },
      {
        "title": "멀티플레이",

        "text": "PC 두 대에서 Steam 로비 생성, 참가, 친구 초대를 확인했습니다. Steamworks.NET은 로비와 P2P 연결을, NGO는 호스트와 클라이언트 간 게임 상태 동기화를 담당합니다.",
        "stage": "2인 검증"
      },
      {
        "title": "집과 협동 시스템",

        "text": "집 운전, 상태 관리, 수리와 물리 기반 협동 시스템.",
        "stage": "개발 목표"
      },
      {
        "title": "소통과 게임 콘텐츠",
        "text": "거리 기반 보이스 채팅과 무전기, UI, 콘텐츠 기획, 밸런스 관리.",
        "stage": "개발 목표"
      }
    ],
    "systems": [
      {
        "title": "네트워크 동기화",
        "text": "Unity NGO (Netcode for GameObjects) 기반 멀티플레이 동기화와 Steamworks.NET을 이용한 Steam P2P 연동을 개발 범위로 두고 있습니다."
      },
      {
        "title": "공유되는 집의 상태",
        "text": "집의 운전, 수리, 상태 관리를 협동 플레이에 연결하는 것이 목표입니다."
      },
      {
        "title": "플레이어 간 소통",
        "text": "거리 기반 보이스 채팅과 무전기를 개발 목표로 두고 있습니다."
      }
    ],
    "architectureLabel": "협동 플레이 흐름",
    "flow": [
      "운전",
      "집의 이동과 상태 공유",
      "수리",
      "자원 수집",
      "함께 목적지로"
    ],
    "problem": {
      "title": "한 채의 집, 여러 플레이어의 상호작용",
      "context": "운전, 수리, 자원 수집이 하나의 집을 중심으로 이어지는 협동 플레이를 목표로 합니다.",
      "approach": "캐릭터 상호작용과 집의 상태 관리, 온라인 동기화를 담당합니다.",
      "result": "PC 두 대로 Steam 로비에 접속해 캐릭터 선택과 이동, 점프를 확인했습니다. 세 명이 함께하는 원정은 개발 중입니다."
    },
    "testing": {
      "summary": "2PC 로비 연결과 2인 캐릭터 동작을 확인했습니다. 3인 전체 플레이와 연결 해제 시나리오는 검증 전입니다.",
      "items": [
        "개별 기능의 구현 상태와 계획 구분",
        "협동 플레이 화면과 네트워크 검증 자료 추가",
        "팀 내 기여 범위와 공개 자료 확정"
      ],
      "label": "개발 진행 중"
    },
    "sources": [
      {
        "label": "담당 영역, 개발 목표, 진행 상태",
        "url": "https://github.com/mjoon31/mjoon31/blob/main/README.md"
      }
    ]
  }
];

export const skills = [
  {
    "title": "Unity",
    "icon": "unity",
    "url": "https://github.com/mjoon31/slime-raising/blob/main/Assets/02_Scripts/Scene%20Manager/SceneLoading.cs",
    "text": "게임플레이 구현, 비동기 씬 전환\n프리팹 관리와 에디터 도구 제작"
  },
  {
    "title": "C#",
    "icon": "csharp",
    "url": "https://github.com/mjoon31/slime-raising/wiki/07-Patterns-and-Code#상태-변경과-자료구조",
    "text": "기능별 책임 분리와 게임 상태 관리\n이벤트 처리와 오브젝트 풀링 구현"
  },
  {
    "title": "NGO, Steam P2P",
    "icon": "network",
    "url": "./projects/house-haulers/#contributions",
    "text": "Steam 로비 연동과 멀티플레이 환경 구축\nPC 2대에서 캐릭터 동작 동기화 검증"
  },
  {
    "title": "이해와 검증",
    "icon": "spark",
    "url": "https://github.com/mjoon31/gamedev-lab/blob/main/09_%EC%B2%B4%EB%A0%A5%20%EC%83%81%ED%83%9C%EC%99%80%20%EB%B3%80%EA%B2%BD%20%EC%95%8C%EB%A6%BC%20%EC%8B%A4%EC%8A%B5%20(2026-11-20)/03_%EC%B2%B4%EB%A0%A5%EB%B3%80%EA%B2%BD%EC%9D%B4%EB%B2%A4%ED%8A%B8%EB%B0%9C%ED%96%89.md",
    "text": "문제 재현과 원인 분석, 수정 후 재검증\nUnity Profiler 활용, Android 실기기 테스트"
  }
];

const projectPeriod = slug => projects.find(project => project.slug === slug).developmentPeriod.split('\n')[0];

export const experience = [
  {
    "time": projectPeriod("slime-raising"),
    "type": "개인 프로젝트",
    "title": "슬라임키우기",
    "summary": "모바일 RPG를 기획하고 C#으로 전투와 성장, 저장 시스템 및 몬스터 풀링을 직접 구현.",
    "text": "기획부터 게임플레이, UI, 사운드, 로컬라이제이션, 데이터 저장까지. 하나의 게임 흐름을 단독으로 연결한 경험입니다.",
    "slug": "slime-raising"
  },
  {
    "time": projectPeriod("ham-pocha"),
    "type": "개인 프로젝트 | AI 협업",
    "title": "햄포차",
    "summary": "개발 시작 3주 후 비공개 테스트를 진행하고 참여자 피드백을 반영해 총 5주 만에 Google Play 정식 출시.",
    "text": "게임과 포차 운영 규칙을 설계하고 AI와 함께 구현했습니다. Android 실기기에서 플레이와 저장 복원을 확인하고 Unity Profiler로 지역 전환 구간을 측정했습니다.",
    "slug": "ham-pocha"
  },
  {
    "time": "개발 진행 중",
    "type": "팀 프로젝트",
    "title": "하우스 홀러스",
    "summary": "Steam P2P 연동 후 PC 2대에서 로비 접속과 캐릭터 이동, 점프 동기화 확인.",
    "text": "2인 팀으로 3인 온라인 협동 게임을 개발하고 있습니다. 캐릭터 상호작용과 멀티플레이, 집의 협동 시스템을 담당 영역으로 두고 있습니다.",
    "slug": "house-haulers"
  },
  {
    "time": "지속 학습",
    "type": "개인 학습",
    "title": "GameDev Lab",
    "summary": "Unity와 C#의 핵심 원리를 직접 구현하고 자동 채점으로 발견한 오류와 해결 과정을 기록.",
    "text": "AI를 활용한 로컬 학습 플랫폼을 구축하고, 문제 분석, 코드 구현, 자동 채점, 오류 분석, GitHub 기록으로 이어지는 학습 과정을 운영합니다.",
    "url": "https://github.com/mjoon31/gamedev-lab"
  }
];
