import type { Project } from "../types";
import { jobFitShots as s } from "../images";

const alt = {
  home: "취업핏 로그아웃 첫 화면: 왼쪽에 '내게 맞는 공고, 이유까지 보여 드려요' 제목과 이력서 올리기·조건 직접 고르기 버튼, 오른쪽에 회계 담당·서울·경력 2년·연봉 3,500만 원 이상 예시 조건으로 본 88점·88점·80점 예시 공고 세 개. 직무·경력·지역은 맞음, 연봉은 모름(비공개)·일부 맞음으로 표시",
  login: "취업핏 로그인 카드: 'Google로 계속하기' 버튼, '로그인 없이 공고 보기' 링크, 개인정보 처리방침 링크. 다른 로그인 수단이나 체험 버튼은 없음",
  conditions: "취업핏 조건 직접 고르기 4단계 중 3단계 근무 조건: 희망 근무 지역에서 서울이 선택돼 있고 중요도는 '꼭 맞아야 함', 근무 방식과 고용 형태는 '맞으면 좋음', 아래에 '서울 · 정규직'과 '추천 공고 보기' 버튼",
  chat: "취업핏 전체 공고 목록(공고 5,529개, '조건 정하기' 버튼) 옆 대화 칸: 내가 쓴 '서울에서 백엔드 개발 일 찾아요, 경력 2년이에요'를 직무 백엔드 개발·지역 서울·경력 2년으로 정리한 답, '적용을 눌러야 바뀌어요' 안내와 조건 바꾸기 제안 카드 윗부분, 희망 연봉 빠른 답 버튼 세 개, 맨 아래 '직접 쓴 글과 위쪽 공고 요약은 AI 서비스로 보내요' 문구",
  howTo1: "취업핏 사용 방법 안내 1/3: 비교표의 100점 칸을 강조하고 '내 조건과 얼마나 맞는지예요. 합격 가능성이 아니에요.'라고 설명하는 말풍선과 건너뛰기·다음 버튼",
  howTo2: "취업핏 사용 방법 안내 2/3: 맞음·일부 맞음·모름·다름 범례를 강조하고 '맞는 조건은 체크만 하고, 걸리는 것만 색으로 보여요. 회색은 일부 맞음, 살구는 공고에 정보 없음, 빨강은 다름이에요.'라고 설명하는 말풍선",
  howTo3: "취업핏 사용 방법 안내 3/3: 오른쪽 대화 칸을 가리키며 '조건은 여기에 말로 쓰면 바꿀 수 있어요. 바꾸기 전에 제안으로 먼저 보여 드려요. 공고마다 더보기에서 그 공고를 물어볼 수 있어요.'라고 설명하는 말풍선",
  compare: "취업핏 점수 순 공고 비교표(로그인, 희망 직무 데이터 엔지니어): 희망 직무 202개 중 100점 두 개(데이터 엔지니어, 역량 5/5), 99점 두 개(Data Analytics Engineer·DBA, 경력 '일부 맞음 · 조금 부족', 역량 3/3), 94점 하나(역량 5/6)가 직무·경력·역량·지역·고용 형태 열의 판정과 함께 놓여 있고 줄마다 저장 버튼이 있음",
  detail: "취업핏 공고 상세(로그인): 데이터 엔지니어 (DMP 개발 및 운영) 100점, 저장하기·원문에서 지원하기 버튼, 점수 근거 표에 직무 '1순위 직무와 같음', 경력 '요구 3년 이상', 역량 '5/5 · 5개 중 5개 보유', 지역·고용 형태 '꼭 맞아야 함'이 모두 맞음",
  detailPrep: "취업핏 공고 상세 아래쪽(로그인): 요구 기술 Python·MySQL·SQL·Airflow·AWS에 보유 표시, '지원 준비하기' 버튼이 있는 지원 준비 칸('아직 저장된 지원 준비 결과가 없어요'), '이 추천이 나와 맞나요?'에 잘 맞아요·잘 안 맞아요 버튼",
  board: "취업핏 지원 현황 보드(로그인): 저장함에 100점 데이터 엔지니어 (DMP 개발 및 운영)와 94점 [AX AgentX] 데이터 엔지니어(RAG/LLM Pipeline) 카드 두 장, 지원함·면접·결과 칸은 '아직 없어요'",
};

export const jobFit: Project = {
  slug: "job-fit",
  key: "jobfit",
  mono: "JF",
  title: "취업핏",
  titleEn: "job-fit",
  period: "2026.10 —",
  kind: "2인 팀 프로젝트",
  badges: [{ text: "운영 배포 · 정식 출시 전", tone: "accent", pulse: true }],
  description:
    "이력서와 희망 조건으로 채용공고를 규칙 점수 순으로 비교하고, 조건마다 맞는 근거와 모르는 부분을 함께 보여 주는 웹 서비스 — AI는 글을 읽고 정리하는 곳에만 쓴다. 순위에도 AI를 넣을지는 72번 호출 비교 실험을 세 차례 돌렸고 아직 정하지 않았다",
  descriptionSrc: "JF/README:5, 17 · JF/docs/AI_LOG.md:108-109, 130, 166-167 · JF/docs/STATUS.md:47",
  links: [
    { kind: "external", label: "jobfit-dev-143b3.web.app", href: "https://jobfit-dev-143b3.web.app" },
    { kind: "note", label: "비공개 팀 저장소 · 면접 시 코드 공유" },
  ],
  chips: ["실험 설계", "순위 측정 도구", "AI 적용 범위", "React", "Firebase", "DeepSeek", "개인정보 가림"],
  media: {
    card: { kind: "image", image: s.jfCompare, alt: alt.compare, wide: true, tag: "운영 사이트 캡처 · 로그인 · 2026-12-02" },
    /* user-flow order: home → login → pick conditions → or say them in chat → in-app guide → comparison table → job detail → application prep entry → board */
    gallery: [
      { kind: "image", image: s.jfHome, wide: true, cap: "첫 화면 · 예시 추천", alt: alt.home },
      { kind: "image", image: s.jfLogin, wide: true, cap: "로그인", alt: alt.login },
      { kind: "image", image: s.jfConditions, wide: true, cap: "조건 직접 고르기", alt: alt.conditions },
      { kind: "image", image: s.jfChat, wide: true, cap: "대화로 조건 제안 · 로그아웃", alt: alt.chat },
      { kind: "image", image: s.jfHowTo1, wide: true, cap: "사용 방법 1/3 · 점수의 뜻", alt: alt.howTo1 },
      { kind: "image", image: s.jfHowTo2, wide: true, cap: "사용 방법 2/3 · 판정 색", alt: alt.howTo2 },
      { kind: "image", image: s.jfHowTo3, wide: true, cap: "사용 방법 3/3 · 대화로 조건 바꾸기", alt: alt.howTo3 },
      { kind: "image", image: s.jfCompare, wide: true, cap: "점수 순 비교표", alt: alt.compare },
      { kind: "image", image: s.jfDetail, wide: true, cap: "공고 상세 · 점수 근거", alt: alt.detail },
      { kind: "image", image: s.jfDetailPrep, wide: true, cap: "요구 기술 · 지원 준비", alt: alt.detailPrep },
      { kind: "image", image: s.jfBoard, wide: true, cap: "지원 현황 보드", alt: alt.board },
    ],
    note: "모두 2026-12-02 운영 사이트 캡처다(1440×900). 처음 네 장은 로그아웃 상태, 나머지 일곱 장은 내 계정으로 로그인한 상태다. 로그인 화면은 이름·계정 정보와 내 경력 표시를 캡처 전에 화면에서 가렸고, 비교표는 희망 직무를 데이터 엔지니어로 잠시 바꿔 찍은 뒤 원래 조건으로 되돌렸다. 역량 개수와 경력 판정은 계정에 저장된 실제 기술·경력으로 계산된 값이다. 지원 현황의 두 공고는 캡처를 위해 저장했다가 지웠다. 로그아웃 대화는 AI가 아니라 브라우저 안의 규칙 해석기가 답한다 — 코드는 로그인 계정이 없으면 서버를 부르기 전에 규칙 해석기로 넘긴다(web/src/chat/aiEngine.ts:133-134). 그 화면 맨 아래의 'AI 서비스로 보내요' 문구는 로그인 여부와 관계없이 늘 보이는 안내이고(web/src/chat/Dock.tsx:240), 이 캡처의 글은 AI 서비스로 가지 않았다. AI 대화·AI 추천 이유·지원 준비 결과는 찍지 않았다 — 이 계정에서 AI 기능 이용 동의를 하지 않았고, 동의 없이는 열리지 않는다. 체험 계정 화면도 없다 — 운영 사이트가 체험 선택지를 내놓지 않았다.",
  },
  sections: [
    {
      label: "한 줄 요약",
      blocks: [
        {
          type: "paragraph",
          variant: "intro",
          text: "구직자가 공고를 하나씩 열어 보지 않아도, 내 조건으로 매긴 점수 순으로 공고를 비교하고 칸마다 왜 그 점수인지 확인하게 하는 웹 서비스. 점수는 AI가 아니라 규칙으로 매기고 합격 확률처럼 표현하지 않는다. 지원은 원문 사이트에서 한다.",
          src: "JF/PRODUCT.md:15, 37 · JF/README:5, 10",
        },
        {
          type: "paragraph",
          variant: "role",
          text: "역할 — 2인 팀(파트너 `mhju0`). 내가 한 것: 이전 구현 인계, 이력서 분석, AI 연동(Gemini → DeepSeek), 상담 대화 서버, 추천 방식 비교 실험, 순위 측정 도구, 점수 규칙 `rule-v2`~`v5`·`v9`·`v11`~`v13`, 지원 준비 체크리스트(파트너가 통합·보완), 동의 문구 v1~v3, 일부 화면(AI 동의 창 간소화, 대화 칸의 지난 대화·답 아래 공고 버튼). 파트너가 한 것: 화면 대부분(시안과 전면 교체), 공고 수집·정리·갱신, 점수 규칙 `rule-v1`·`v6`~`v8`·`v10`·`v14`~`v16`, App Check와 AI 전체 하루 상한, 체험 계정. 운영 배포는 둘 다 했고, 2026-12-01에 배포 명령은 파트너가 실행하기로 정했다.",
          src: "JF PR 목록 (2026-12-02 조회) · JF git log -S (web/src/score.ts) · JF PR #50 · #96 · #98 · #100 · JF/docs/DECISIONS.md:70-72, 589, 762, 771",
        },
      ],
    },
    {
      label: "문제와 근거",
      blocks: [
        {
          type: "quote",
          text: '"공고를 하나씩 열어 보는 대신, 내 조건에 맞는 공고와 그 이유를 빨리 알고 싶은 상황이다."',
          src: "JF/PRODUCT.md:15",
        },
        {
          type: "paragraph",
          text: "두 번째 목표는 팀이 AI를 쓸모가 분명한 곳에만 쓴다는 것을 보여 주는 것. 규칙으로 충분한 곳(추천 점수)은 규칙으로 두고, 시도와 실패를 근거와 함께 기록한다.",
          src: "JF/README:17 · JF/PRODUCT.md:21 · JF/docs/AI_LOG.md:3, 7",
        },
      ],
    },
    {
      label: "가설과 수정",
      blocks: [
        { type: "subLabel", text: "프로젝트 흐름 — PR 120개 기준", src: "JF PR #1~#121 (#57은 이슈)" },
        {
          type: "timeline",
          rows: [
            {
              label: "출발",
              sub: "10-23 ~ 11-02",
              text: "파트너가 저장소를 열었다. 나는 먼저 만들던 이전 구현의 요구사항·결정·DB/API 계약을 인계 문서 27개로 올렸고 코드는 옮기지 않았다. 파트너가 Supabase 대신 Firebase로 웹 골격을 새로 만들고, 내 이전 배점(업무 40 · 역량 30 · 경력 15)을 단순화한 규칙 점수 `rule-v1`로 시작했다. 점수 규칙 판(`rule-vN`)은 계산식을 바꿀 때마다 올리는 번호다.",
              src: "JF PR #4 · JF PR #5 · JF PR #12",
            },
            {
              label: "화면 구조",
              sub: "11-05",
              text: "파트너가 화면을 왼쪽 메뉴 · 대화 칸 · 비교 결과 칸 구조로 바꿨다. 대화로 정리한 조건은 초안으로 보이고 사용자가 눌러야 적용된다. 범위는 맞는 공고를 찾아 원문으로 연결하는 데까지로 정했다.",
              src: "JF PR #21 · #22 · JF/docs/DECISIONS.md:126-138",
            },
            {
              label: "AI 교체",
              sub: "11-06",
              text: "Gemini 무료 등급(혼잡하면 대체 모델로 넘김)에서 DeepSeek 공식 API 한 모델로 바꿨다. 다시 시도와 모델 넘기기를 없애고 60초 제한을 뒀다. 같은 PR에 로그인 후 상담 대화 서버(`chat-v1`), 서버 쪽 개인정보 가림, 전체 삭제의 서버 이전, 추천 방식 비교 실험을 넣었다. DeepSeek가 데이터를 중국에 저장한다는 점과 국외 이전 고지 문제는 위험으로 기록했다. 내 작업이다.",
              src: "JF PR #25 · JF/docs/DECISIONS.md:30-32, 56-58, 188-191",
            },
            {
              label: "공고 대량 수집",
              sub: "11-06 ~ 11-10",
              text: "파트너가 공고를 1,073개에서 7,745개, 307,161개, 329,266개로 늘렸다. 방문할 때마다 Firestore에서 전체를 읽던 구조를 Hosting 파일로 바꾸고 지역별 조각으로 나눴다.",
              src: "JF PR #27 · JF PR #32 · JF PR #46",
            },
            {
              label: "자동 갱신",
              sub: "11-12 ~ 11-30",
              text: "파트너가 매일 신규·마감을 확인하고 주 1회 전체를 점검하는 자동 갱신을 만들었다. 11-13부터 매일 실패해 원인을 차례로 고쳤고, 주간 점검을 한 주 안에 끝내려고 예약 실행을 하루 2번 더했다. 그 뒤 11월 비공개 저장소 GitHub Actions 사용이 2,009분(취업핏 1,460분)이 되어 한도를 넘었고 11-25 실행이 막혔다. 예약을 줄였다가 11-30에 자동 갱신을 껐다. 대신 운영자가 원문을 확인한 공고 1~25건을 수동 실행으로 반영하는 경로를 만들었고, 기록된 반영은 11-30의 1건 한 번이다. 끈 시점에 주간 점검 대상 345,768개 중 114,241개가 남아 있었다.",
              src: "JF PR #48 · #67 · #75 · #84 · #114 · JF/docs/STATUS.md:9 · JF/docs/DECISIONS.md:754-756 · JF/docs/JOB_REFRESH.md:35",
            },
            {
              label: "화면 전면 교체",
              sub: "11-16 · 11-26",
              text: "파트너가 시안 12화면을 React로 모두 다시 만들고 옛 화면을 지웠다(PR 하나에 파일 87개 변경). 저장한 공고를 저장함·지원함·면접·결과 단계로 나누면서, 11-05에 하지 않기로 했던 지원 단계 관리가 범위에 들어왔다. 11-26에는 '추천'과 '공고 탐색'을 '공고' 탭 하나로 합쳤다.",
              src: "JF PR #63 · #65 · #87 · JF/docs/DECISIONS.md:137, 446, 502",
            },
            {
              label: "순위 측정과 점수 규칙",
              sub: "11-26 ~ 11-29",
              text: "추천 상위가 맞는지 조사하니 시험 프로필 8개의 상위 30개 240칸 중 54개가 제목만 읽어도 틀렸다(조사와 판정은 내가 맡긴 Claude Code 에이전트가 했고, 판정자는 에이전트 하나다). 점수를 고치기 전에 전후를 같은 조건으로 재는 도구 `tools/ranking-eval`을 먼저 만들었다(내 작업). 이 도구로 재면서 `rule-v12`·`rule-v13`은 내가, `rule-v14`~`rule-v16`은 파트너가 올렸다. 파트너가 정한 기준값은, 내가 Claude Code 에이전트에게 맡겨 값을 하나씩 이웃 값으로 바꿔 재게 했다. 잴 수 있었던 값 중 지금 값보다 뚜렷이 나은 값이 없어 유지하기로 했다. 5개 값은 측정으로 판단하지 못했고, 1개('10년 이상'을 120개월로 보는 값)는 출시 뒤 다시 본다. 9개 프로필 기준 맞음 183 → 185, 틀림 56 → 54로 거의 그대로다.",
              src: "JF PR #88 · #89 · #95 · #102 · #105 · JF/docs/verification/2026-11-26-site-audit.md:3 · JF/docs/DECISIONS.md:713-718 · JF/docs/STATUS.md:13, 27 · JF/docs/AI_LOG.md:277, 280",
            },
            {
              label: "AI 대화",
              sub: "11-27 ~ 11-28",
              text: "내 로그인 계정으로 Claude Code 에이전트에게 운영 사이트를 점검하게 했다. 대화 16번 가운데 AI가 공고 질문 8개에 답하지 못했다. AI가 공고 자료를 받지 않았기 때문이다. 붙인 공고와 위쪽 공고 요약을 AI에 보냈다(`chat-v2`). 이어서 지난 대화 이어 보기(프롬프트와 무관한 화면 변경)와, 답에 붙는 공고 바로 가기(`chat-v4`)를 넣었다. 여기까지가 내 작업이다. 파트너가 `chat-v3`·`chat-v5`~`chat-v7`로 이어 고쳤다. 대화 판(`chat-vN`)은 프롬프트를 바꿀 때마다 올리는 번호다.",
              src: "JF/docs/verification/2026-11-27-live-test.md:3-4 · JF/docs/AI_LOG.md:243-245, 255, 267-268 · JF/docs/STATUS.md:21 · JF PR #95 · #96 · #98",
            },
            {
              label: "App Check와 하루 상한",
              sub: "11-29",
              text: "파트너가 AI 함수 4개에 App Check 토큰을 요구하고 서비스 전체 AI 호출을 하루 1,000회로 막았다. App Check는 요청이 실제 앱에서 왔는지 확인하는 Firebase 기능이다. 나는 Claude Code 에이전트에게 맡겨 운영 로그를 따로 조회하게 했고, 토큰 없는 호출 145건이 시험 스크립트와 확인용 호출뿐이라는 결과를 보고 동의했다. 1,000회는 실제 비용을 보고 정한 값이 아니다.",
              src: "JF PR #106 · JF/docs/DECISIONS.md:691-693, 716 · JF/docs/AI_LOG.md:277",
            },
            {
              label: "동의 문구",
              sub: "11-06 ~ 12-01",
              text: "AI 사용 동의는 방향이 여러 번 바뀌었다. 처음에는 이력서 분석 전에 동의를 받았다. 내가 동의 없이 안내 페이지에만 공개하기로 바꿨고(11-06), 파트너가 국외 이전 동의 창을 다시 넣었다(11-08). 동의 글이 바뀌면 동의 판을 올려 다시 묻는 것이 규칙이다. 파트너의 `chat-v5`에서 보내는 공고가 5개에서 10개로 늘 때 이 규칙이 한 번 빠져, 동의 창은 '위쪽 공고 5개'라고 하는데 서버는 10개를 보내고 있었다. 이 차이는 내가 맡긴 Claude Code 에이전트의 검토에서 나왔고, 내가 문구를 고치고(v2) 문구의 수와 서버 값을 묶는 시험을 붙였다. 현재 판은 파트너가 올린 v4다.",
              src: "JF/docs/DECISIONS.md:203-204, 293-294, 724-726 · JF/docs/AI_LOG.md:279 · JF PR #102 · #108 · #109 · JF/functions/src/consent.ts:5-6",
            },
            {
              label: "비로그인 시작 화면 · 체험 계정",
              sub: "12-01 ~ 12-02",
              text: "파트너가 주소 `/`를 비로그인 시작 화면으로 바꾸고, Google 없이 쓰는 24시간 체험 계정을 만들었다(Firebase 익명 계정, AI 기능 4개에 따로 동의, 하루 AI 50회). 체험은 새 접수를 닫은 채 배포했다. 2026-12-02 운영 사이트에는 체험 버튼이 보이지 않는다.",
              src: "JF PR #119 · #120 · JF/docs/DECISIONS.md:770, 776 · JF/web/src/pages/Start.tsx:36",
            },
          ],
        },
        { type: "subLabel", text: "추천 순위에 AI를 어디까지 쓸까 — 비교 실험", src: "JF/docs/DECISIONS.md:213-215" },
        {
          type: "timeline",
          rows: [
            {
              label: "출발 질문",
              text: "AI를 추천에 어디까지 관여시킬까. 미리 적어 둔 가설은 없고, 비교 설계와 판단 기준만 정하고 시작했다. ① 규칙 상위 5개 + AI 설명, ② 규칙 상위 20개 안에서 AI 조정, ③ AI가 전체 공고에서 직접 고르기를 가상 구직자 8명으로 비교했다.",
              src: "JF/docs/DECISIONS.md:213-215",
            },
            {
              label: "실측 1",
              text: "72번 모두 성공, 없는 공고·회사·지역을 지어낸 사례는 세 방식 모두 0건. 그러나 반복 일관성은 ① 1.00 · ② 0.75 · ③ 0.58이었고, ③은 호출당 입력 약 5만 토큰에 20초 안팎이 걸렸다.",
              src: "JF/docs/AI_LOG.md:109",
            },
            {
              label: "발견",
              text: "모델의 생각 모드가 기본으로 켜져 있었고 출력 토큰 대부분이 생각 글이었다. 끄고 다시 돌리니 비용 상한은 0.27 → 0.12달러, ③ 호출 시간은 평균 2.9초, 일관성은 ① 1.00 · ② 0.90 · ③ 0.74가 됐다. 대신 맥락 반영은 조금 줄었다.",
              src: "JF/docs/AI_LOG.md:128-140",
            },
            {
              label: "재정의",
              text: "후보 집합에서 문제를 찾았다. 경력은 100점 중 15점이라 업무·기술이 맞으면 신입에게도 경력 5년 이상 공고가 올라왔다. 그래서 경력 요구가 내 경력보다 3년 이상 많으면 후보에서 빼는 `rule-v9`를 넣었다. 같은 때 1번 인물에서 대화에 없던 추가 직무도 뺐다. 그 뒤 다시 돌리자 ②가 9/24 → 12/23이 됐다(72번 중 71번 성공). 두 가지를 함께 바꿔 각각의 효과는 나눠 재지 않았다.",
              src: "JF/docs/DECISIONS.md:324-325 · JF/docs/AI_LOG.md:166-168",
              quote: {
                text: '"경력이 크게 모자란 공고가 후보에서 빠지자 ②가 가장 좋아졌다. 1번 상황은 세 방식 모두 O가 됐다."',
                src: "JF/docs/AI_LOG.md:168",
              },
            },
            {
              label: "지금",
              text: "세 방식 중 무엇을 쓸지는 아직 정하지 않았다. 상태 문서에 [Open]으로 남아 있고, 결정 기록 D-039의 상태는 '한쪽 결정, 파트너 확인 필요'다. 실험은 2026-11-08 이후 다시 돌리지 않았다. 서비스의 순위는 계속 규칙이 매긴다.",
              src: "JF/docs/STATUS.md:47 · JF/docs/DECISIONS.md:214",
            },
          ],
        },
      ],
    },
    {
      label: "반증 신호와 대응",
      blocks: [
        {
          type: "paragraph",
          text: '자동 사실 검사가 0건이어도 추천 이유 글은 지어낸다. 8번 상황에서 "신규 영업 목표 없이"라는 이유가 여러 방식에서 나왔지만 공고 자료에 근거가 없었다. 자동 검사는 이런 문장을 잡지 못한다.',
          src: "JF/docs/AI_LOG.md:123, 141",
        },
        {
          type: "paragraph",
          text: "대응 — 방식마다 공고를 하나씩 '대화에 맞나'로 판정했다(Claude 판정, 사람 평가가 아님). 이유 글의 지어낸 말은 첫 판정(`rule-v6` 후보, 방식마다 공고 120개)에서 ① 21 · ② 22 · ③ 29건이었다. `rule-v9`로 다시 돌린 판정에서는 ① 20 · ② 22 · ③ 19건이었다. 첫 판정에서는 ③이 가장 많았고 재실행에서는 ③이 가장 적다. AI 관여가 클수록 지어낸 말이 늘어난다고 말할 근거는 없다. 방식을 고르기 전에는 AI가 순위에 관여하는 방식을 서비스에 넣지 않았다(규칙 점수는 `rule-v9` 이후로 계속 바뀌었다).",
          src: "JF/docs/AI_LOG.md:160-162, 166 · JF/docs/experiments/chat-recommend/REPORT.md:40-46 · JF/docs/DECISIONS.md:215",
        },
        {
          type: "bullets",
          items: [
            {
              text: "경력 숫자는 0인데 상세 조건에 경력이 적힌 공고는 점수로 잡히지 않는다. 자료를 고치는 대신 찾아내는 도구를 만들어 저장소 공고 1,035개 중 3개를 찾았다. 운영 자료 전체 점검은 아직 하지 않았다.",
              src: "JF/docs/DECISIONS.md:326 · JF/docs/STATUS.md:48",
            },
            {
              text: "동의 창 문구와 실제 전송이 달랐다(공고 5개라고 안내, 실제 10개 전송). 문구를 고치고 동의 판을 올려 기존 동의자에게 다시 물었다.",
              src: "JF/docs/DECISIONS.md:724-725",
            },
            {
              text: "AI에 보내는 공고 내용도 가리게 했다가 뺐다. 내 지시를 Claude가 '공고 내용도 가린다'로 넓게 읽어 만든 것이다. 구현은 Codex가 했고, Claude가 첫 구현을 로컬 공고 329,266개에 적용해 세어 보니 공고 번호 388개가 바뀌고 제목 28개와 업무 줄 85개가 잘못 지워졌다. 합성 시험은 통과한 상태였다. 먼저 연락처 패턴만 가리게 고쳤고, 같은 날 내가 가릴 대상은 사용자의 개인정보이지 공개 공고가 아니라고 바로잡아 공고 가림을 뺐다.",
              src: "JF/docs/AI_LOG.md:285-287 · JF/docs/DECISIONS.md:743-745",
            },
            {
              text: "내가 만들고 파트너가 통합·보완한 지원 준비 생성은 파트너가 가상 이력서로 돌린 실제 AI 시험에서 10건 중 3건, 30건 중 5건만 성공했다. 나머지는 형식 오류(INTERNAL)였다. 실패한 답의 원본이 없어 원인은 아직 모른다.",
              src: "JF/docs/AI_LOG.md:215, 217, 234-235 · JF/docs/STATUS.md:53 · JF PR #40 · #43",
            },
          ],
        },
      ],
    },
    {
      label: "결정 — 만든 것 / 안 만든 것",
      blocks: [
        {
          type: "issues",
          made: {
            items: [
              { text: "대화가 정리한 조건은 제안 — 사용자가 '적용'을 눌러야 추천에 반영", src: "JF/PRODUCT.md:25 · JF/README:12" },
              {
                text: "로그인 없는 대화는 브라우저의 규칙 해석기(`chat-rule-v3`)가 답한다. AI 대화(`chat-v7`)는 로그인, 국외 이전 동의, App Check 토큰이 모두 있어야 한다",
                src: "JF/docs/DECISIONS.md:197, 691 · JF/functions/src/chat.ts:21 · JF/web/src/chat/ruleEngine.ts:34",
              },
              { text: "AI는 서버 함수에서만 호출 · 60초 제한 · 다시 시도와 다른 모델로 넘어가기 없음", src: "JF/docs/DECISIONS.md:190" },
              {
                text: "AI에 보내는 사용자 글(프로필·대화·이력서)은 서버에서 한 번 더 가림 (웹과 같은 규칙, 시험으로 일치 확인). 공개 공고 내용은 가리지 않음",
                src: "JF/docs/foundation/architecture.md:14 · JF/docs/DECISIONS.md:744",
              },
              {
                text: "점수는 현재 `rule-v16`. `rule-v9`의 '경력 3년 이상 모자란 공고 제외'는 그대로 살아 있고 상세에 이유를 표시",
                src: "JF/web/src/score.ts:35, 38 · JF/docs/DECISIONS.md:324",
              },
              {
                text: "대화 답이 말한 공고에 '공고 보기'·'원문 열기' 버튼. AI는 주소를 쓰지 않고, 공고 번호와 주소는 AI에 보내지 않음",
                src: "JF PR #98 · JF/docs/STATUS.md:19",
              },
              {
                text: "AI 호출 한도 — 사용자별 하루 분석 5 · 추천 이유 5 · 대화 50 · 지원 준비 5, 서비스 전체 하루 1,000회 (전체 상한은 파트너 구현)",
                src: "JF/functions/src/usage.ts:9, 15",
              },
            ],
          },
          notMade: {
            items: [
              { text: "추천 순위를 AI에 넘기기 — 세 방식 중 선택은 아직 미결이고, 그 전엔 AI가 순위에 관여하는 방식을 서비스에 넣지 않음", src: "JF/docs/STATUS.md:47 · JF/docs/DECISIONS.md:215" },
              { text: "비싼 모델 비교 — 비용 때문에 빠른 모델만 사용", src: "JF/docs/DECISIONS.md:215" },
              { text: "경력 어긋남 자동 수정 — 도구는 찾기만 하고 자료는 고치지 않음", src: "JF/docs/DECISIONS.md:326" },
              {
                text: "AI에 보내는 공고 내용 가림 — 내 지시를 에이전트가 넓게 읽어 만든 것이라 뺌. 그 전에 실제 자료에 적용해 세어 오탐(번호 388 · 제목 28 · 업무 줄 85)을 찾았다",
                src: "JF/docs/AI_LOG.md:285-287 · JF/docs/DECISIONS.md:743-745",
              },
              { text: "사이트 안 지원서 작성·제출 — 지원은 원문 사이트에서", src: "JF/docs/DECISIONS.md:138 · JF/README:5" },
              { text: "공고 자동 갱신 — 파트너가 만들었다가 Actions 사용량 때문에 2026-11-30에 끔", src: "JF/docs/DECISIONS.md:754-756" },
            ],
          },
        },
      ],
    },
    {
      label: "성공 지표와 측정 설계",
      blocks: [
        {
          type: "paragraph",
          text: "추천 방식 실험의 판단 기준 세 가지 — 대화에 맞는가(사람이 표시하기로 했으나 내 요청으로 Claude가 대신 판정), 사실을 지어내지 않았는가(자동 검사), 반복해도 같은가(상위 5개 겹침). 제품의 성공 기준은 사용자가 조건을 직접 확인한 뒤 납득할 수 있는 공고를 저장하거나 지원 판단을 내리는 것이다. 이 기준을 실제 사용자로 잰 기록은 없다. 외부 이용 분석 도구는 없고, 서버가 날짜별 대화·메시지·위기 표시·오류·답 평가·초안 적용 수를 익명으로 센다.",
          src: "JF/docs/DECISIONS.md:215 · JF/docs/AI_LOG.md:160 · JF/PRODUCT.md:20 · JF/web/package.json:18-25 · JF/functions/src/chat.ts:570, 713, 735, 772, 784 · JF/functions/src/usage.ts:8",
        },
        {
          type: "numbers",
          items: [
            { value: "0.27 → 0.12달러", label: "비교 실험 72번 호출 비용 상한 — 생각 모드 끔", src: "JF/docs/AI_LOG.md:134" },
            { value: "208,450 → 28,142", label: "같은 실험의 출력 토큰", src: "JF/docs/AI_LOG.md:135" },
            { value: "② 9/24 → 12/23", label: "대화에 맞는 묶음 — 1번 인물의 추가 직무를 빼고 `rule-v9`를 넣은 뒤. 안 맞는 공고는 21 → 12개(120개 중 → 115개 중). 두 변경의 효과는 나눠 재지 않음", src: "JF/docs/AI_LOG.md:161, 166-168 · JF/docs/experiments/chat-recommend/REPORT.md:45" },
            { value: "0건", label: "첫 두 실행에서 없는 공고·회사·지역·연봉을 지어낸 사례 (자동 검사) — `rule-v9` 재실행에서는 ③이 없는 공고 ID를 2번 지어냄", src: "JF/docs/AI_LOG.md:109, 138, 167" },
            {
              value: "183 → 185 / 270",
              label: "순위 측정의 맞음 수 — 9개 프로필 상위 30개, `rule-v12` → `rule-v16`. 틀림은 56 → 54. 화면 순서로 다시 세면 맞음 170 · 틀림 51 · 애매 28 · 미판정 21",
              src: "JF PR #89 · JF/docs/DECISIONS.md:717-718",
            },
            {
              value: "16/16 → 26/26",
              label: "대화 평가 통과 — 실제 DeepSeek 호출, `chat-v2` → `chat-v7`. 평가 상황 수가 늘어난 것이고, 26개 중 2개는 AI 답이 틀려 서버가 고쳤다. 16/16은 내 실행, 상황 추가와 26/26은 파트너 실행",
              src: "JF/docs/AI_LOG.md:245, 255, 256-268",
            },
          ],
        },
        {
          type: "paragraph",
          variant: "asof",
          text: "2026-12-02 기준 · '대화에 맞나'는 Claude 판정, 순위 측정 판정은 AI가 제목만 읽고 내린 것으로 둘 다 사람 평가가 아님 · 추천 방식 실험은 저장소 공고 1,035개 기준",
          src: "JF/docs/AI_LOG.md:162, 280",
        },
      ],
    },
    {
      label: "직접 구현",
      blocks: [
        {
          type: "chips",
          items: [
            { text: "React 19" },
            { text: "TypeScript" },
            { text: "Vite 8" },
            { text: "Firebase", sub: "Hosting · Firestore · Functions · App Check" },
            { text: "DeepSeek", sub: "deepseek-flash" },
          ],
        },
        { type: "subLabel", text: "아래는 내 PR과 커밋으로 한 것만 적었다 — 코드 작성과 점검에는 Claude Code·Codex 에이전트를 썼다", src: "JF PR 목록 · JF git log (9a4d60e) · JF/docs/AI_LOG.md:98, 194" },
        {
          type: "features",
          items: [
            {
              text: "이력서 분석 — 브라우저에서 PDF·DOCX·TXT 글자를 뽑고 개인정보를 가린 뒤 서버가 AI로 프로필 항목을 정리. 출력은 허용값 목록으로 고정하고 서버에서 다시 검사해 모양이 틀리면 실패 처리. 처음에는 Gemini로 만들었다",
              src: "JF/docs/AI_LOG.md:30 · JF PR #12",
            },
            {
              text: "AI 호출을 Gemini에서 DeepSeek 공식 API로 전환하고(잔액 소액 충전을 비용 상한으로 사용), 생각 모드를 꺼 상담 답 2~4초",
              src: "JF/docs/DECISIONS.md:190, 227-228",
            },
            {
              text: "상담 대화 서버 `chatReply` — 질문은 하나씩, 조건은 초안으로. 위기 신호가 있으면 서버가 고정 안내 문구를 붙이고, 하루 50개 · 2,000자 한도",
              src: "JF/docs/DECISIONS.md:197-199",
            },
            {
              text: "대화가 공고를 알고 답하게 함 — 붙인 공고와 위쪽 공고 요약을 AI에 보낸다(`chat-v2`). 답이 말한 공고의 바로 가기(`chat-v4`). 지난 대화 이어 보기와 목록(최근 20개)은 프롬프트와 무관한 화면 변경이다. 실제 DeepSeek를 불러 대화를 채점하는 도구 `tools/chat-reply-eval`을 처음 만들었고, 뒤의 평가 상황 추가는 파트너가 했다",
              src: "JF/docs/STATUS.md:19, 21, 23 · JF/docs/AI_LOG.md:244-245, 256-268",
            },
            {
              text: "순위 측정 도구 `tools/ranking-eval` — 웹 점수 코드를 그대로 써서 시험 프로필의 상위 30개를 만들고 판정 파일과 맞춰 센다. AI와 운영 서비스는 부르지 않는다. 이 도구로 재며 `rule-v12`·`rule-v13`을 올렸다",
              src: "JF PR #88 · #89 · #95",
            },
            {
              text: "지원 준비 체크리스트 — AI는 서버가 만든 조건 후보·출처 ID와 정확한 인용만 고르고, 서버가 근거를 검증해 저장. 해석이 불분명하면 '모름'으로 두고 지원 자격을 보증하지 않음. 최초 구현이 내 것이고, 파트너가 검토하며 공고 입력 호환과 생성 지시의 결과 항목 상한을 보완해 통합했다. 실제 AI 시험의 실패는 위 '반증 신호'에 적었다",
              src: "JF/docs/AI_LOG.md:195, 215 · JF PR #40 · #43",
            },
            {
              text: "내 데이터 전체 삭제를 서버로 옮김 — 브라우저 삭제의 500개 한도와 답을 기다리던 대화가 지운 뒤 다시 생기는 경합을 막음",
              src: "JF/docs/DECISIONS.md:218-221",
            },
            {
              text: "파트너가 보완한 가림 규칙을 합성 문장 157개로 점검해, 2월에 시작한 재직 기간과 `Company name:` 뒤 회사 이름이 가려지던 것을 고쳤다. 바뀐 것은 경력 문장 8개이고 개인정보 문장의 결과는 그대로다",
              src: "JF/docs/STATUS.md:10 · JF PR #113",
            },
            {
              text: "배포 검사 보강 — 내 컴퓨터 빌드 설정에 갱신 목록 주소가 없어 옛 공고 목록을 읽는 빌드가 나갈 뻔했다. 배포 전 검사가 이런 빌드를 거부하게 했다",
              src: "JF/docs/STATUS.md:27 · JF PR #89",
            },
          ],
        },
        {
          type: "numbers",
          items: [
            { value: "28 / 120", label: "내가 올린 PR / 전체 PR — 27개 병합, 1개는 스스로 닫음", src: "JF PR 목록 (2026-12-02 조회)" },
            { value: "119 / 402", label: "내 커밋 / 전체 커밋 (병합 커밋 제외)", src: "JF git log (9a4d60e)" },
            { value: "887", label: "전체 자동 검사 통과 수 (Chromium 포함, 건너뜀 0) — 팀 전체 값. PR 본문 기준이고 상태 문서는 885로 적는다", src: "JF PR #121 · JF/docs/STATUS.md:6" },
          ],
        },
        {
          type: "paragraph",
          variant: "asof",
          text: "2026-12-02 main `9a4d60e` 기준 · 887은 두 사람 코드 전체의 검사 수이며 내 작성분만의 수가 아님 · 두 사람 모두 Claude Code·Codex를 써서 작업했고 저장소 기록에 도구 이름이 함께 적혀 있다",
          src: "JF PR #121 · JF/docs/AI_LOG.md:98, 256 · JF/docs/STATUS.md:6",
        },
      ],
    },
    {
      label: "현재 상태와 다음",
      blocks: [
        {
          type: "paragraph",
          variant: "todo",
          text: "운영 배포 · 정식 출시 전 — 운영 주소에 배포돼 누구나 열 수 있지만, 저장소 기록은 지금을 정식 출시 전으로 적는다. 처리방침은 법률 검토 전 초안이고, 정식 출시 전에 확인할 항목이 남아 있으며, 정식 출시를 적은 기록은 찾지 못했다. 11-29 조회 기준으로 운영에서 AI를 가장 많이 쓴 날이 토큰 있는 호출 23건(11-26)이었다. 가장 최근 배포 기록은 2026-12-02 12:57 KST(파트너, 계정 삭제 재인증과 실행 계정 분리)다. 공개 공고는 345,768건(2026-11-30, 공고 전용 Hosting 기준)이다. 로그인 없이 시작 화면, 조건 고르기, 점수 순 비교, 공고 상세, 규칙 대화를 쓸 수 있다. AI 기능 4개(이력서 분석·추천 이유·대화·지원 준비)는 Google 로그인과 국외 이전 동의가 있어야 한다. 점수는 `rule-v16`, 대화는 `chat-v7`이다.",
          src: "JF PR #121 · JF/docs/privacy-notice.md:5 · JF/docs/STATUS.md:9, 11, 46 · JF/docs/DECISIONS.md:691, 716, 776 · JF/functions/src/chat.ts:21",
        },
        {
          type: "paragraph",
          variant: "todo",
          text: "만들었지만 열지 않은 것 — 체험 계정은 코드와 운영 설정(하루 AI 50회, 만료 자료 정리)까지 들어갔지만 새 접수가 닫혀 있다. 2026-12-02 운영 사이트의 시작·로그인 화면에는 체험 버튼이 없고 로그인 수단은 Google 하나다. 열기 전에 고칠 것으로 만료 직전 Google 연결 때 계정이 정리될 수 있는 문제가 적혀 있다. 실제 체험 동작은 운영에서 확인되지 않았다.",
          src: "JF PR #119 · JF PR #121 · JF/docs/DECISIONS.md:770 · JF/docs/verification/2026-12-01-security-audit.md:64",
        },
        {
          type: "paragraph",
          variant: "todo",
          text: "꺼져 있는 것 — 공고 자동 갱신은 2026-11-30부터 꺼져 있다. 새 공고와 마감은 자동으로 반영되지 않는다. 운영자가 원문을 확인한 공고 1~25건을 수동 실행으로 반영하는 경로가 있고, 기록된 반영은 11-30의 1건 한 번뿐이다. 수동 실행이 지금 켜져 있는지는 기록이 엇갈린다(아래).",
          src: "JF/docs/DECISIONS.md:754-756 · JF/docs/STATUS.md:9 · JF PR #114 · JF/docs/JOB_REFRESH.md:22, 35",
        },
        {
          type: "paragraph",
          variant: "todo",
          text: "정하지 않았거나 확인하지 못한 것 — 대화 안 추천 방식(①②③) 선택. 지원 준비 생성 실패의 원인. 추천 이유 글의 사실성 보완. 같은 점수 공고가 많은 문제. 12-02 배포 뒤 운영에서의 Google 재인증, 새 동의 판(v4) 재동의, 실제 AI 전송, 전체 삭제·탈퇴의 실동작. 운영에서 대화와 추천 이유는 이전 동의 판 때 확인했고(11-27, 11-30), 이력서 분석은 11-27에 가상 이력서 1건을 운영에서 돌려 봤다(이전 판). 그 뒤 배포에서는 이력서 분석·지원 준비의 운영 호출이 미확인으로 남아 있다. 개인정보 처리방침은 운영자·시행일 등 빈칸 4개를 채워 공개했지만 법률 검토를 받지 않았고, 공개 공고 삭제 요청 연락처와 공고 출처별 이용 범위 확인이 남아 있다.",
          src: "JF/docs/STATUS.md:11, 23, 41, 43, 47, 52-54 · JF PR #121 · JF/docs/verification/2026-12-01-security-audit.md:34 · JF/docs/privacy-notice.md:5",
        },
        {
          type: "paragraph",
          variant: "todo",
          text: "기록이 서로 다른 곳 — ① 보안 보완의 운영 배포: 상태 문서(12-02 01:20 작성)는 운영 배포와 체험 설정(D-120)이 남았다고 적는다. 같은 작업의 PR 본문(12-02 13:01 갱신)은 12:57 배포를 마쳤다고 적는다. 체험 설정은 보안 점검 문서(12-02 12:37)와 PR 본문이 모두 접수를 닫은 채 AI 하루 한도 50을 적용했다고 적는다. 보안 점검 문서 자체는 배포를 아직 할 일로 적는다. PR 본문 쪽이 나중이다. ② 검사 수: 상태 문서는 885개·통합 10개 묶음, PR 본문은 887개·통합 12개 묶음이다. PR 본문이 나중이다. ③ 수동 공고 갱신: PR #114 본문(11-30)과 상태 문서는 공고 갱신을 수동 실행용으로 활성화했다고 적고, 결정 기록 D-117은 수동 실행을 포함해 두 워크플로가 중단됐다고 적는다. 상태 문서와 D-117의 이 문장은 같은 커밋(12-01 00:55)에 들어 있어 어느 쪽이 나중인지 기록만으로 가릴 수 없다. ④ 분담: 작업 규칙 문서(11-06)는 화면은 파트너, 서버·AI·데이터는 나라고 적는다. 그 뒤의 실제 PR에서는 파트너가 공고 자료·App Check·전체 상한을, 내가 대화 칸 화면 일부를 했다. ⑤ 제품 문서는 점수를 아직 `rule-v6`라고 적는다(코드는 `rule-v16`). ⑥ 공고 수: 앱 배포 기록의 329,266건은 앱 Hosting에 함께 올리는 옛 목록이고, 345,768건은 공고 전용 Hosting의 목록이다.",
          src: "JF/docs/STATUS.md:6, 9, 27 · JF PR #114 · #121 · JF/docs/verification/2026-12-01-security-audit.md:57, 64 · JF/docs/DECISIONS.md:756 · JF/docs/JOB_REFRESH.md:22 · JF/docs/foundation/working.md:11 · JF/PRODUCT.md:37 · JF/web/src/score.ts:35 · JF git blame (9a4d60e)",
        },
      ],
    },
  ],
};
