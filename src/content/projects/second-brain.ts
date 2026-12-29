import type { Project } from "../types";
import { secondBrainShots as s } from "../images";

const alt = {
  graph: "Second Brain 그래프 화면: 왼쪽에 주장 6,182개와 점 6,401개라는 집계, 검색 상자, 색 기준과 배치 버튼, 유형별 개수. 오른쪽에 수천 개의 점이 한국 경제, 미국 경제, 금리·통화정책, 반도체·AI, 조선·해운 같은 주제 묶음 이름표 주위에 퍼져 있고, 위쪽에 질문 상자가 있음",
  answer: "Second Brain 그래프 위에 열린 답변 창: '나라빚이 가장 많은 나라는 어디야?'라는 질문에 일본의 GDP 대비 정부 총부채비율 255.2%를 [1][2][3] 번호와 함께 답하고, 아래에 번호별 근거 주장 세 개와 글 날짜, 검색에 함께 쓴 낱말이 나열됨",
};

const SITE = "https://seungyoonssecondbrain.vercel.app";
const ABOUT = "Second Brain · 만든 과정";

export const secondBrain: Project = {
  slug: "second-brain",
  key: "secondbrain",
  mono: "SB",
  title: "Second Brain",
  titleSub: "주장 단위 지식 그래프",
  period: "2026.06 — 2026.12",
  kind: "개인 프로젝트",
  badges: [],
  cardBadges: [],
  description:
    "경제 블로그 글을 한 문장짜리 주장 6천여 개로 바꾸고, 근거를 번호로 인용해 답하는 봇을 만들었다 — 12월에 AI 에이전트에게 자료와 검색을 재게 해서, 틀린 주장 1,183개와 못 찾던 질문을 고쳤다",
  links: [
    { kind: "external", label: "사이트", href: SITE },
    { kind: "external", label: "만든 과정", href: `${SITE}/about` },
    { kind: "external", label: "전체 그래프 둘러보기", href: `${SITE}/graph` },
  ],
  chips: ["측정 설계", "검색", "자료 검증", "Next.js", "Gemini API"],
  media: {
    card: { kind: "image", image: s.sbGraph, alt: alt.graph, wide: true, tag: "운영 사이트 캡처 · 2026-12-28" },
    gallery: [
      { kind: "image", image: s.sbGraph, wide: true, cap: "전체 그래프 · 주장 6,182개", alt: alt.graph },
      { kind: "image", image: s.sbAnswer, wide: true, cap: "근거 번호를 붙인 답 · ‘나라빚’으로 물어도 ‘국가부채’ 주장을 찾는다", alt: alt.answer },
      {
        kind: "terminal",
        file: "second-brain-eval.txt",
        command: "$ npm run eval",
        title: "npm run eval",
        cap: "eval — 시험 질문 169개로 검색을 잰 결과",
        thumb: "eval",
      },
    ],
  },
  sections: [
    {
      label: "한 줄 요약",
      blocks: [
        {
          type: "paragraph",
          variant: "intro",
          text: "경제 블로그 글을 한 문장짜리 주장 6천여 개로 바꾸고, 근거를 번호로 인용해 답하는 봇을 만들었다 — 12월에 AI 에이전트에게 자료와 검색을 재게 해서, 틀린 주장 1,183개와 못 찾던 질문을 고쳤다.",
        },
        { type: "subLabel", text: "무엇인가 — 글을 통째로 넣지 않고 주장 하나씩 저장하는 개인 지식 그래프" },
        {
          type: "bullets",
          items: [
            { text: "저장 단위는 문서가 아니라 주장 하나다. 글에서 사실 하나를 한 문장으로 뽑아 파일 하나에 담고, 어느 글의 몇 번째 줄에서 나왔는지 남긴다." },
            { text: "봇은 질문에 맞는 주장 60개와 원문 단락 5개를 찾아 Gemini에 넘긴다. 답에 붙은 번호가 실제 목록에 있는지 코드로 확인하고, 유효한 번호가 하나도 없으면 답을 버리고 거절한다." },
            { text: "자료는 다른 사람이 쓴 블로그 글이고, 주장마다 원문 주소를 붙였다. 전체 그래프는 위의 둘러보기 링크에서 비밀번호 없이 볼 수 있다." },
          ],
        },
        { type: "paragraph", variant: "role", text: "역할 — 문제 정의 · 설계 · 결과 판단 (1인. 코드 작성과 추출, 대조, 측정, 리뷰는 AI 에이전트에 나눠 맡김)" },
      ],
    },
    {
      label: "문제와 근거",
      blocks: [
        {
          type: "paragraph",
          text: "7월에 만든 첫 판은 돌아가는 데까지였다. 12월에 다시 보니 두 가지를 확인한 적이 없었다 — 뽑아 둔 주장이 원문과 맞는지, 검색이 질문에 맞는 주장을 찾는지.",
        },
        {
          type: "bullets",
          items: [
            { text: "7월에 뽑은 주장 가운데 856개는 원문 문장을 거의 그대로 옮긴 것이었다.", src: ABOUT },
            {
              text: "나머지 2,640개를 원문과 대조하니 1,183개(45%)를 고쳐야 했고, 428개(16%)는 뜻이 달라질 만큼 틀려 있었다 — 글쓴이의 추측을 사실처럼, 예정된 일을 끝난 일처럼, 숫자의 단위나 대상을 잘못 옮긴 경우가 많았다.",
              src: ABOUT,
            },
            { text: "검색은 질문과 글의 낱말이 다르면 찾지 못했다. ‘나라빚’으로 물으면 ‘국가부채’라고 쓴 주장을 놓쳤다.", src: ABOUT },
          ],
        },
      ],
    },
    {
      label: "가설과 수정",
      blocks: [
        {
          type: "timeline",
          rows: [
            {
              label: "첫 판",
              sub: "2026.07",
              text: "에이전트 24개에 나눠 한꺼번에 뽑았다. 9개만 끝났고 만들어진 파일 약 3,600개에 불량이 많아, 그 묶음을 모두 되돌리고 작업 기준을 문서로 다시 정했다.",
            },
            {
              label: "다시 뽑기",
              sub: "2026.12",
              text: "에이전트가 링크, 날짜, 인용문까지 손으로 적게 한 것이 오류의 원인이었다(날짜와 해시 약 225건이 틀려 있었다). AI는 주장 문장과 근거 줄 번호만 쓰고 나머지는 스크립트가 채우게 바꿨다. 숫자가 그 줄에 있는지는 코드가, 뜻이 맞는지는 뽑지 않은 다른 에이전트가 확인한다.",
            },
            {
              label: "검색",
              sub: "2026.12",
              text: "질문의 낱말이 그대로 든 주장만 고르던 방식을 버렸다. 글자가 겹치는 정도로 순위를 매기고, 원문 단락도 찾고, 작은 모델이 질문을 글에서 쓸 법한 낱말로 바꿔 함께 찾는다.",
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
          text: "내가 고친 것을 내가 확인하면 같은 곳을 또 놓친다. 작업이 끝난 뒤 AI 리뷰어 7개에 자료, 코드, 화면, 문서를 나눠 맡겼고, 고친 뒤에 한 번 더 맡겼다.",
        },
        {
          type: "bullets",
          items: [
            {
              text: "1차 리뷰 192건(주요 25건). 처리했다고 표시돼 있었지만 주장이 하나도 없는 글이 있었고, 내린 복사 문장 812개가 가리키던 주장은 279개만 맞았다.",
              src: ABOUT,
            },
            {
              text: "2차 리뷰 151건(주요 4건). 공개 페이지에 손으로 적어 둔 숫자가 자료와 달랐던 것이 여기서 나왔다 — 그 뒤로 그 숫자는 자료에서 직접 읽는다.",
              src: ABOUT,
            },
            { text: "지적은 다른 에이전트가 다시 재현한 것부터 고쳤다. 2차 리뷰에서 다시 확인한 82건 가운데 틀린 지적은 없었다." },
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
              { text: "근거 줄 번호로 뽑는 도구와, 뽑지 않은 에이전트가 다시 읽는 단계" },
              { text: "숫자 검사 — 주장에 나온 숫자가 인용한 줄이나 글 날짜에 없으면 거절한다" },
              { text: "검색 시험 169문항과 빌드 관문 — 찾던 질문을 못 찾게 되면 빌드가 멈춘다" },
              { text: "프로젝트에 관한 주장에 블로그 글이 출처로 섞이지 못하게 막는 검사 — 도구, 자료 검사, 공개 파일 생성 세 군데" },
            ],
          },
          notMade: {
            items: [
              { text: "벡터 검색 — 글자 겹침 검색으로 169문항 가운데 167문항이 닿아서 미뤘다" },
              { text: "사람이 표본을 읽는 검수 — 하지 못했다. 그래서 ‘틀린 것 몇 개’는 오류율이 아니라 AI가 찾아낸 개수라고 적어 둔다" },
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
          text: "지표는 ‘답이 되는 자료가 봇에게 넘어갔는가’ 하나다. 봇에게 주장 60개와 원문 단락 5개를 보내므로, 정답이 그 안에 들었는지를 질문 169개로 센다. 네트워크와 API 키 없이 몇 초에 돈다.",
        },
        {
          type: "numbers",
          items: [
            { value: "167 / 169", label: "답이 되는 자료가 봇에게 넘어간 질문 (작은 모델의 도움 없이 질문만으로는 160)", src: "npm run eval · 2026-12-28" },
            { value: "112 → 151", label: "답이 주장에 있는 152문항 — 7월 방식 → 지금 방식", src: "npm run eval · 2026-12-28" },
            { value: "94 · 123", label: "정답 주장을 첫 번째로 / 세 번째 안에 찾은 질문 (152문항 중)", src: "npm run eval · 2026-12-28" },
            { value: "38 / 40", label: "일상어로 풀어서 바꿔 물은 질문 (질문만으로는 33)", src: "npm run eval · 2026-12-28" },
          ],
        },
        { type: "terminal", file: "second-brain-eval.txt", title: "npm run eval", command: "$ npm run eval" },
        {
          type: "paragraph",
          text: "한계도 같이 적는다. 시험 질문은 자료를 보면서 만든 것이고, 12월에 질문 4개의 정답 기준을 넓혔다. 넓히기 전 기준으로는 167이 아니라 166이다. 처음 보는 질문에서 얼마나 찾는지는 재지 않았다.",
          src: ABOUT,
        },
      ],
    },
    {
      label: "구현",
      blocks: [
        {
          type: "chips",
          items: [
            { text: "Next.js 16" },
            { text: "React 19" },
            { text: "Tailwind CSS 4" },
            { text: "3d-force-graph" },
            { text: "Gemini API" },
            { text: "Python" },
            { text: "Vercel" },
          ],
        },
        {
          type: "features",
          items: [
            { text: "추출 도구 — 글을 번호 붙은 줄로 보여 주고, 에이전트가 쓴 문장과 줄 번호를 검사한 뒤 주소, 날짜, 해시, 인용문을 채운다" },
            { text: "검색 — 글자 두 개 단위로 순위를 매기고, 주장과 원문 단락을 따로 찾는다. 연도나 ‘지금’이 든 질문은 순위를 조정한다" },
            { text: "답변 검사 — 답의 인용 번호를 목록과 대조하고, 없는 번호가 붙은 문장은 지운다" },
            { text: "3D 그래프 — 주장 6천여 개를 주제 묶음 24개로 나눠 보여 준다" },
            { text: "잠금 스위치 — 전체 그래프를 설정 하나로 누구에게나 열거나 비밀번호 뒤로 잠근다" },
          ],
        },
        {
          type: "numbers",
          items: [
            { value: "6,182", label: "살아 있는 주장 (2026-12-28)" },
            { value: "24", label: "주제 묶음" },
            { value: "30", label: "답변과 검색 테스트 통과" },
          ],
        },
      ],
    },
    {
      label: "현재 상태와 다음",
      blocks: [
        { type: "paragraph", text: "운영 중이다. 자료는 2026년 6월 30일까지의 글이고, 숫자는 2026년 12월 28일에 쟀다.", variant: "asof" },
        {
          type: "bullets",
          items: [
            { text: "뽑기도 대조도 AI가 했다. 사람이 표본을 읽어 확인한 적이 없다.", src: ABOUT },
            { text: "7월에 뽑은 주장은 틀린 곳만 고쳤다. 고친 1,183개는 고친 에이전트 말고는 다시 읽지 않았다.", src: ABOUT },
            { text: "내 생각을 담은 주장은 6개뿐이다. 남의 글을 정리하는 데서 내 메모를 쌓는 쪽으로 옮기는 것이 다음이다.", src: ABOUT },
          ],
        },
      ],
    },
  ],
};
