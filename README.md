# 김명준 Myoungjoon Kim | Unity Client Developer

### About Me

Unity와 C#으로 모바일 게임 두 편을 개발하고 햄포차를 Google Play에 출시한 신입 클라이언트 개발자입니다.

현재는 2인 팀에서 **온라인 협동 게임의 Unity 클라이언트**를 맡아 Steam P2P를 연동하고 NGO로 캐릭터 동작을 동기화하고 있습니다.

**Codex와 Unity를 연동한 게임 제작 파이프라인**을 구축하고, 프로젝트를 진행하며 반복되는 개발 작업을 공용 에디터 도구로 자동화하고 있습니다.

**[My Website](https://mjoon31.github.io/mjoon31/)** | **[대표 프로젝트 보기](https://mjoon31.github.io/mjoon31/#projects)**

---

## Tech Stack

| Category | Technologies |
|---|---|
| Engine | Unity 2022.3 LTS |
| Language | C# |
| Networking | NGO, Steamworks.NET |
| Backend | Firebase |
| AI Collaboration | OpenAI Codex, Unity MCP |
| Development Tools | Unity Editor Scripting |

---

## Projects

<img src="https://raw.githubusercontent.com/mjoon31/slime-raising/main/Assets/04_Images/Sprites/UI/Icon/AppIcon.png"
     alt="슬라임키우기 앱 아이콘"
     width="140"
     align="left" />

### 01. 슬라임키우기 | Slime Raising

**담당 역할** | 개인 개발 | 전투, 성장, 게임 진행 클라이언트 직접 구현

**2D 모바일 액션 로그라이크 RPG**

`Unity` `C#` `Android`

**개인 프로젝트** | **개발 기간** 2026.03.18 ~ 2026.09.30

<br clear="left" />

몬스터를 처치하고 경험치를 획득하여 다양한 스킬과 능력을 성장시키는 2D 모바일 액션 로그라이크 게임입니다.

**핵심 플레이**

몬스터 처치와 경험치 획득 → 레벨업과 스킬 선택 → 웨이브와 보스 전투 → 보상 정산과 영구 능력 강화

**주요 구현**
- 캐릭터 조작 및 전투, 몬스터 AI 시스템
- 스킬, 패시브, 능력 강화 시스템
- 웨이브, 라운드, 보스 전투 및 게임 진행 관리
- UI, 사운드, 로컬라이제이션 및 유저 데이터 관리
- ScriptableObject 기반 스킬, 전투 데이터 관리
- 몬스터 ID별 오브젝트 풀 관리, 마지막 몬스터를 반환한 다음 프레임에 풀 정리. [몬스터 생성 코드](https://github.com/mjoon31/slime-raising/blob/main/Assets/02_Scripts/Manager/SpawnManager.cs) | [풀링 구조](https://github.com/mjoon31/slime-raising/wiki/12-Memory-and-Pooling)

**[프로젝트 상세 소개](https://mjoon31.github.io/mjoon31/projects/slime-raising/)** | **[프로젝트 GitHub 저장소 보기](https://github.com/mjoon31/slime-raising)** | **[프로젝트 자료](https://mjoon31.github.io/mjoon31/projects/slime-raising/#resources)** | **[개발 위키](https://github.com/mjoon31/slime-raising/wiki)** | **[수정 기록](https://github.com/mjoon31/slime-raising/wiki/19-Troubleshooting)** | [첫 실행 이슈](https://github.com/mjoon31/slime-raising/issues/4)

---

<img src="docs/assets/media/ham-pocha/app-icon.png"
     alt="햄포차 앱 아이콘"
     width="140"
     align="left" />

### 02. 햄포차 | Ham Pocha

**담당 역할** | 개인 개발 | 게임 설계, AI 작업 지시와 Android 검수

**캐주얼 경영 시뮬레이션**

`Unity` `C#` `Android` `URP` `Firebase`

**개인 프로젝트 | AI 협업** | **개발 기간** 2026.11.05 ~ 2026.12.12 | **정식 출시**

2026.12.12 Google Play 정식 출시 | [Google Play 스토어](https://play.google.com/store/apps/details?id=com.mjoon31.hampocha&hl=ko&gl=KR) | [itch.io 게임 소개](https://pebbles-dev.itch.io/ham-pocha)

<br clear="left" />

햄포차는 햄스터가 숲에서 재료를 모아, 마을의 포차를 운영하는 캐주얼 경영 시뮬레이션 게임입니다.  
손님의 주문에 맞춰 직접 조리하고 서빙하며, 장사를 통해 레시피를 강화하고 새 숲과 야시장을 엽니다.

**핵심 플레이**

숲 탐험과 재료 수집 → 실내 조리와 서빙, 야시장 판매 → 레시피 강화와 지역 해금 → 마감과 휴식

**주요 구현**
- **실내 주문과 조리**는 플레이 피드백을 바탕으로 개편했습니다. 플레이어가 직접 주문을 받으면 손님 머리 위에 메뉴와 남은 시간을 표시하고, 조리대에는 재료를 넣을 때마다 더 필요한 수량을 표시합니다.
- **야시장 직원과 화로**는 굽는 꼬치와 진열 대기 중인 꼬치를 따로 표시합니다.
- **씬 전환과 영업 상태:** 실내와 마을 씬을 함께 유지해 화면을 오가는 동안에도 조리와 손님 행동이 이어집니다. [씬 연결과 영업 흐름](https://github.com/mjoon31/ham-pocha/wiki/First-Business-Day)
- **집 꾸미기와 저장:** 격자 점유와 접근 경로를 검사해 가구를 배치하고, Firebase와 로컬 JSON으로 계정별 진행을 저장합니다.

**AI 협업과 검수**

Codex와 Unity를 MCP로 연결하고, `AGENTS.md`에 참고 문서와 코드 규칙, 수정 범위를 정리했습니다.  
기능을 따로 검수할 수 있는 단위로 나눠 역할별 대화에 기대 동작과 완료 기준을 전달하고, 결정 사항과 변경 파일, 검사 결과는 공용 메모에 남겨 중복 작업을 줄였습니다.  
AI에 구현과 컴파일 검사를 맡기고, 저는 Android 실기기에서 직접 플레이하며 게임 전반의 조작과 진행 흐름을 검수했습니다. 변경 내역을 이슈와 대조한 뒤 승인한 파일만 GitHub Actions로 공개했습니다.

**[프로젝트 상세 소개](https://mjoon31.github.io/mjoon31/projects/ham-pocha/)** | **[프로젝트 GitHub 저장소 보기](https://github.com/mjoon31/ham-pocha)** | **[프로젝트 자료](https://mjoon31.github.io/mjoon31/projects/ham-pocha/#resources)** | **[개발 위키](https://github.com/mjoon31/ham-pocha/wiki)** | **[공개 코드](https://github.com/mjoon31/ham-pocha/tree/main/Assets/02_Scripts)**

---

### 03. 하우스 홀러스 | House Haulers

**담당 역할** | 2인 팀 | Unity 클라이언트, NGO 동기화와 Steam 연동

**3인 온라인 협동 캐주얼 생존 어드벤처**

`Unity` `C#` `NGO(Netcode for GameObjects)` `Steamworks.NET` `Steam P2P`

**2인 팀 프로젝트 | 개발 진행 중**

**기획 기록** 2026.10

세 명의 플레이어가 기계 다리가 달린 집을 함께 운반하며 운전, 수리, 자원 수집을 통해 목적지까지 이동하는 온라인 협동 게임입니다.

**핵심 플레이**

팀원과 역할 분담 → 집 운전 → 연료와 수리 재료 채집 → 집 수리와 위험 대응 → 체크포인트 통과 → 정착지 도착

**주요 구현**
- **멀티플레이:** NGO와 Steam P2P를 연동하고, 서로 다른 PC 2대에서 Steam 로비 생성, 참가, 친구 초대를 확인했습니다.
- **캐릭터 조작:** 개발자 2인 테스트에서 캐릭터 중복 선택 차단과 이동, 점프, 애니메이션 전환을 확인했습니다.
- **아이템 데이터:** 도구와 재료의 공통 데이터를 구성했습니다.

**구현 예정**
- 집 운전과 연료 관리, 자원 채집, 도구 장착, 집 수리의 협동 흐름
- 체크포인트 저장과 복원, 거리 기반 음성 채팅과 무전기 통신

**[프로젝트 상세 소개](https://mjoon31.github.io/mjoon31/projects/house-haulers/)** | **[개발기획서](https://mjoon31.github.io/mjoon31/assets/resources/house-haulers/development-plan.pdf)**

---

<img src="docs/assets/images/game-production-pipeline.svg" alt="게임 제작 파이프라인 아이콘" width="140" align="left" />

### 04. 게임 제작 파이프라인 | Game Production Pipeline

**담당 역할** | 개인 개발 | 파이프라인 구조 설계, AI 협업 관리, 개발 자동화 및 검증

**AI 기반 게임 제작 및 개발 자동화**

`Unity 2022.3.62f3` `C#` `Codex` `Unity MCP` `CLI`

**개인 프로젝트** | **개발 기간** 2026.12.12 ~ 진행 중

<br clear="left" />

게임 리뷰와 시장 조사에서 얻은 아이디어를 기획과 Unity 프로토타입 제작에 활용하고, 여러 프로젝트에서 만든 도구와 검증 절차를 다음 게임에서도 재사용하기 위해 구축한 게임 제작 파이프라인입니다.

프로젝트마다 수정할 범위와 검사 방법을 등록합니다. Codex는 열린 Unity 에디터에서 MCP로 필요한 정보를 조회하고, 일괄 작업은 격리 사본에서 CLI로 실행합니다.

**게임 제작 흐름**

게임 리뷰 및 조사 → 초기 기획 → Unity PoC 검증 → 확장 기획 → 작품별 Unity 프로젝트 제작

**주요 구현**

- **프로젝트 연동** | 게임 리뷰, 기획, 캐릭터와 공용 에셋 제작, PoC와 본 제작을 단계별로 연결
- **AI 협업 관리** | 프로젝트별 Codex 스킬 구성과 역할별 작업 권한 설정
- **[변경 범위 통제](https://github.com/mjoon31/game-dev-pipeline-public/wiki/Shadow-Regression)** | 공용 코드와 에셋의 참조 관계를 분석해 수정 범위와 보호 대상 지정
- **[독립 QA](https://github.com/mjoon31/game-dev-pipeline-public/wiki/AI-Collaboration)** | 별도 대화에서 요청과 실행 기록을 대조하고 주요 기능은 격리 환경에서 재현
- **개발 자동화** | 프로젝트별 에셋, Play 모드, 빌드 검사와 실패한 작업본 보존 및 복구 절차 구축
- **공용 에디터 도구** | 반복 작업을 자동화하는 기능을 독립적인 도구로 분리하고 필요한 도구만 선택해 재사용
- **[공용 게임 시스템](https://github.com/mjoon31/game-dev-pipeline-public/wiki/Shared-Game-Systems)** | 조리와 지역 이동 등 여러 게임에 쓰는 기능을 공용으로 분리하고 작품별 데이터와 연결해 재사용
- **작업 인계와 버전 관리** | 변경 파일과 검증 결과를 대조해 작업 재개 시 다시 시험할 항목을 구분

팀 프로젝트에서는 기존 협업 방식을 먼저 익히고, 필요할 때 동료들과 상의해 일부 절차를 활용하려 합니다.

**[프로젝트 상세 소개](https://mjoon31.github.io/mjoon31/projects/game-production-pipeline/)** | **[프로젝트 GitHub 저장소 보기](https://github.com/mjoon31/game-dev-pipeline-public)** | **[개발 위키](https://github.com/mjoon31/game-dev-pipeline-public/wiki)** | **[검증 기록](https://github.com/mjoon31/game-dev-pipeline-public/wiki/Validation)** | **[공용 에디터 도구](https://github.com/mjoon31/game-dev-pipeline-public/wiki/Unity-Editor-Tools)**

---

## Learning & Development Log

### GameDev Lab

**AI를 활용해 자체 구축한 게임 개발 학습 플랫폼**

Unity와 C# 기반 게임 클라이언트 개발 역량을 강화하기 위해 개인 학습 플랫폼을 구축하고 운영하고 있습니다.

게임 개발에 필요한 개념을 학습하고, 실제 게임에서 쓰이는 기능을 난이도별로 직접 구현하며 문제 해결 능력을 기르고 있습니다.

**학습 프로세스**

개념 학습 → 문제 분석 → 직접 구현 → 자동 채점 → 오류 분석 및 개선 → GitHub 기록

**주요 학습 영역**

- C# 객체지향 설계, 자료구조 및 알고리즘
- 캐릭터 상태, 인벤토리, 장비, 퀘스트 등 게임 시스템 구현
- 이벤트 처리, 상태 전환 및 예외 상황 관리
- 기존 코드 분석, 오류 원인 추적 및 리팩터링

**[GameDev Lab 저장소](https://github.com/mjoon31/gamedev-lab)** | **[대표 풀이](https://github.com/mjoon31/gamedev-lab#대표-풀이)** | **[학습 플랫폼 화면](https://github.com/mjoon31/gamedev-lab#학습-화면)**

---

### OpenAI Academy | Codex Pathway

**AI 기반 개발 자동화와 협업 프로세스 학습**

효율적인 개발 환경을 구축하고 여러 프로젝트를 체계적으로 관리하기 위해 OpenAI Academy의 Codex 트랙을 수료했습니다.

학습한 내용을 게임 제작 파이프라인에 적용해 프로젝트별 AI 작업 절차와 역할 분담, 자동 검증 및 작업 인계 구조를 설계했습니다.

| 수료일 | 교육 과정 | 주요 학습 내용 |
|---|---|---|
| 2026.12.10 | Get Started with Codex | 코드 분석, 기능 구현, 오류 수정 |
| 2026.12.11 | Extend Codex Workflows | 프로젝트별 설정, 반복 작업 자동화 |
| 2026.12.12 | Scale Codex Across Teams and Systems | 역할 분담, 권한 관리, 협업 체계 |

**[Codex Pathway 수료증](https://oaiacademy.credential.net/4f9a2788-a271-4d18-aa24-e113ba09553d#acc.cxQ8UmaC)** | **[학습 내용 적용 프로젝트](https://mjoon31.github.io/mjoon31/projects/game-production-pipeline/)**

---

### Game Research & Review

**게임 플레이 경험을 기반으로 한 게임 분석과 기획 자료 축적**

다양한 장르의 게임을 직접 플레이하며 게임의 핵심 구조와 재미 요소를 분석하고 블로그에 리뷰를 작성하고 있습니다.

플레이 경험과 시장 조사, 이용자 평가를 함께 기록하고 새로운 게임을 기획할 때 참고할 수 있도록 자료를 정리하고 있습니다.

**주요 분석 영역**

- 핵심 게임 플레이와 반복 구조
- 성장 시스템, 콘텐츠 구성 및 동기 부여 요소
- 수익 모델과 이용자 평가
- 게임별 차별점과 신규 기획 아이디어

**[게임 리뷰 블로그](https://mjoon31.tistory.com/)** | **[게임 기획 및 제작 과정](https://mjoon31.github.io/mjoon31/projects/game-production-pipeline/#workflow)**

---

## Contact

<p>
  <a href="mailto:xxmj96@gmail.com"><kbd>Email</kbd></a>
  <a href="https://mjoon31.github.io/mjoon31"><kbd>Website</kbd></a>
  <a href="https://mjoon31.tistory.com"><kbd>Blog</kbd></a>
</p>
