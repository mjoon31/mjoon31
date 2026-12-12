# 김명준 Myoungjoon Kim | Unity Client Developer

### 👋 About Me

Unity와 C#으로 게임을 개발하는 신입 클라이언트 개발자입니다.

개인 모바일 게임 개발 경험을 바탕으로, 현재는 **NGO와 Steam P2P를 활용한 온라인 협동 게임**을 개발하고 있습니다.

🌐 **[My Website](https://mjoon31.github.io/mjoon31/)** | **[대표 프로젝트 보기](https://mjoon31.github.io/mjoon31/#projects)**

---

## 🛠 Tech Stack

| Category | Technologies |
|---|---|
| Engine | Unity 2022.3 LTS |
| Language | C# |
| Networking | NGO(Netcode for GameObjects), Steamworks.NET |
| Backend | Firebase |


---

## 🎮 Projects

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
- 몬스터 ID별 오브젝트 풀 관리, 마지막 몬스터 반환 후 풀 정리. [몬스터 생성 코드](https://github.com/mjoon31/slime-raising/blob/main/Assets/02_Scripts/Manager/SpawnManager.cs) | [풀링 구조](https://github.com/mjoon31/slime-raising/wiki/12-Memory-and-Pooling)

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

2026.12.12 Google Play 정식 출시 | [Google Play 스토어](https://play.google.com/store/apps/details?id=com.mjoon31.hampocha&hl=ko&gl=KR)

<br clear="left" />

햄포차는 햄스터가 숲에서 재료를 모아, 마을의 포차를 운영하는 캐주얼 경영 시뮬레이션 게임입니다.  
손님의 주문에 맞춰 직접 조리하고 서빙하며, 장사를 통해 레시피를 강화하고 새 숲과 야시장을 엽니다.

**핵심 플레이**

숲 탐험과 재료 수집 → 실내 조리와 서빙, 야시장 판매 → 레시피 강화와 지역 해금 → 마감과 휴식

**주요 구현**
- **실내 주문과 조리**는 손님 머리 위에 접수한 메뉴와 남은 시간을, 조리대 위에 필요한 재료와 수량을 표시합니다.  
  재료를 넣을 때마다 필요한 수량이 갱신됩니다.
- **야시장 직원과 화로**는 굽는 꼬치와 진열 대기 중인 꼬치를 따로 표시합니다.
- **씬 전환과 영업 상태:** 실내와 마을 씬을 함께 유지해 화면을 오가는 동안에도 조리와 손님 행동이 이어집니다. [씬 연결과 영업 흐름](https://github.com/mjoon31/ham-pocha/wiki/First-Business-Day)
- **집 꾸미기와 저장:** 격자 점유와 접근 경로를 검사해 가구를 배치하고, Firebase와 로컬 JSON으로 계정별 진행을 저장합니다.

**AI 협업과 검수**

Codex와 Unity를 MCP로 연결하고, `AGENTS.md`에 참고 문서와 코드 규칙, 수정 범위를 정리했습니다.  
기능을 따로 검수할 수 있는 단위로 나눠 역할별 대화에 기대 동작과 완료 기준을 전달하고, 결정 사항과 변경 파일, 검사 결과는 공용 메모에 남겨 중복 작업을 줄였습니다.  
AI는 구현과 컴파일 검사를 맡았고, 개발자 본인은 Android에서 첫날 안내와 숲 탐험을 직접 플레이해 검수한 뒤 변경 내역과 이슈를 대조해 승인된 파일만 GitHub Actions로 공개했습니다.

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
- **캐릭터 조작:** 2인 테스트에서 캐릭터 중복 선택 차단과 이동, 점프, 애니메이션 전환을 확인했습니다.
- **아이템 데이터:** 도구와 재료의 공통 데이터를 구성했습니다.

**구현 예정**
- 집 운전과 연료 관리, 자원 채집, 도구 장착, 집 수리의 협동 흐름
- 체크포인트 저장과 복원, 거리 기반 음성 채팅과 무전기 통신

**[프로젝트 상세 소개](https://mjoon31.github.io/mjoon31/projects/house-haulers/)** | **[개발기획서](https://mjoon31.github.io/mjoon31/assets/resources/house-haulers/development-plan.pdf)**

---

## 📚 Learning & Development Log

### GameDev Lab

**AI를 활용해 자체 구축한 로컬 학습 플랫폼**을 기반으로 Unity와 C# 게임 클라이언트 개발 역량을 강화하는 개인 학습 프로젝트입니다.

게임 개발에 필요한 핵심 개념과 실무형 문제를 체계적으로 학습하기 위해 **문제 분석 → 코드 구현 → 자동 채점 → 오류 분석 및 개선 → GitHub 기록**으로 이어지는 학습 프로세스를 설계했습니다.

**대표 학습 기록**
- C# 객체지향 설계, 자료구조, 알고리즘 문제 풀이
- 자동 채점에서 실패한 조건 분석, 코드 수정 및 재검증

**[GameDev Lab GitHub 저장소 보기](https://github.com/mjoon31/gamedev-lab)**

---

## 📫 Contact

<p>
  <a href="mailto:xxmj96@gmail.com"><kbd>Email</kbd></a>
  <a href="https://mjoon31.github.io/mjoon31"><kbd>Website</kbd></a>
  <a href="https://github.com/mjoon31"><kbd>GitHub</kbd></a>
  <a href="https://mjoon31.tistory.com"><kbd>Blog</kbd></a>
  <a href="https://soyuverve.itch.io"><kbd>itch.io</kbd></a>
</p>
