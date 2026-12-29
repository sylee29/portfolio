import type { Project } from "../types";
import { replyGateGifs as g } from "../images";

const altL1 = "reply-gate 터미널 녹화: API 키 없이 L1 게이트를 단독 실행해 pii_detected, pass, missing_citation·invalid_citation 판정을 출력";

export const replyGate: Project = {
  slug: "reply-gate",
  key: "replygate",
  mono: "RG",
  title: "reply-gate",
  period: "2026.08 — 2026.11",
  kind: "개인 프로젝트",
  badges: [{ text: "사이클 5 · 실측", tone: "wine" }],
  description: '"LLM이 값을 지어낸다"는 가설을 실측으로 수정하고 문제를 다시 정의한 CS 답변 에이전트 — 결정론 게이트와 LLM 판정, 비용·지연까지 측정',
  links: [{ kind: "external", label: "GitHub", href: "https://github.com/sylee29/reply-gate" }],
  chips: ["문제 재정의", "평가 설계", "Python", "RAG", "pgvector", "LLM 판정"],
  media: {
    card: { kind: "image", image: g.rgL1, alt: altL1, wide: true, unoptimized: true, tag: "터미널 녹화 GIF" },
    gallery: [
      { kind: "image", image: g.rgL1, wide: true, unoptimized: true, cap: "L1 게이트 단독 (API 키 없음)", alt: altL1 },
      { kind: "image", image: g.rgPass, unoptimized: true, cap: "통과", alt: "reply-gate 터미널 녹화: 문의가 L1과 L2 게이트를 통과하는 흐름" },
      { kind: "image", image: g.rgL2, unoptimized: true, cap: "L2 기각", alt: "reply-gate 터미널 녹화: L2 LLM 판정에서 답변 초안이 기각되는 흐름" },
      { kind: "image", image: g.rgEsc, unoptimized: true, cap: "사람에게 인계", alt: "reply-gate 터미널 녹화: 답변을 사람에게 인계하는 흐름" },
    ],
  },
  sections: [
    {
      label: "한 줄 요약",
      blocks: [
        {
          type: "paragraph",
          variant: "intro",
          text: "근거 없는 CS 답변을 스스로 기각하는 이커머스 답변 에이전트. 초안을 잘 쓰는 것이 아니라 틀린 초안을 걸러내는 것이 존재 이유.",
        },
        { type: "paragraph", variant: "role", text: "역할 — 문제 정의 · 조사 · 설계 · 검증 (1인. 코드는 AI 코딩 에이전트가 썼음)" },
      ],
    },
    {
      label: "문제와 근거",
      blocks: [
        {
          type: "quote",
          text: '"LLM 이 만든 CS 답변은 그럴듯하지만 근거가 없을 수 있다. 그리고 그 사실을 LLM 에게 다시 물어보는 것으로는 증명할 수 없다."',
          src: "RG/README:55",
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
              label: "출발 가설",
              text: "LLM은 근거가 없을 때 침묵하지 않고 그럴듯한 값을 채워 넣는다 — 없는 고객센터 번호, 없는 이메일 주소, 정책에 없는 수수료율.",
              src: "RG/problem.md:15-17",
            },
            {
              label: "실측",
              text: "값 날조를 겨냥한 미끼 문의 5건 × 풀셋 라이브 19회(95 케이스-실행)에서 `pii_detected` 발화 0회. 2026-10의 3회에서도 같았다.",
              src: "RG/problem.md:25-27 · RG/README:13",
            },
            {
              label: "재정의",
              text: '문제가 사라진 것이 아니라 위치가 이동했다. 채점표 자체가 무너진 가정("모델이 값을 지어낸다") 위에 있었음을 인정.',
              src: "RG/problem.md:28-29, 193-196",
              quote: { text: '"실측에서 재현되는 실패는 값 날조가 아니라 주제를 다루지 않는 인접 근거를 딛고 답하는 것이다."', src: "RG/problem.md:28-29" },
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
          text: '사이클 3은 게이트 앞(검색 품질)을 같은 방식으로 재봤다. "못 찾는다"는 질의 재작성이 닫았고, "잘못 찾는다"는 유사도 임계값 한 축으로는 닫히지 않는다는 것이 두 번 실측됐다.',
          src: "RG/problem.md:212-217",
        },
        {
          type: "paragraph",
          text: "대응 — 사이클 4에서 채택 축을 두 겹(질의 축 기권 게이트 + 항목 축 절대 하한)으로 늘리고, 회귀 판정을 사람 눈에서 코드(`regression_guard.py`)로 옮겼다.",
          src: "RG/README:731, 740-741",
        },
        {
          type: "paragraph",
          text: "닫지 못한 것도 남겼다 — 판정 픽스처 하나(J11)에서 L2가 모순 사유를 계속 놓친다. 가설 셋(근거 집합·판정 지침·판정 모델)을 각각 실측으로 반증했고, 원인은 단정하지 않는다.",
          src: "RG/README:15",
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
              { text: "`claim + citation_ids` 구조의 답변 초안" },
              { text: "LLM 0회 결정론 게이트 L1 — 근거 무결성 판정" },
              { text: "L1 통과분만 L2(LLM-as-a-judge)로" },
              { text: "회귀 가드 코드화 (`regression_guard.py`)" },
            ],
            src: "RG/README:56, 740",
          },
          notMade: {
            items: [
              { text: "하이브리드(BM25+RRF) · LLM 리랭크 · 큰 임베딩 · 고정 크기 청킹 — 넷 다 측정하고 채택하지 않았다", src: "RG/README:60" },
              { text: "판정 프롬프트 강화(3회 중 1회만 목표 케이스를 닫아 원복) · 판정 프롬프트 캐싱(비용은 줄었지만 미리 정한 집계 지표에 못 미침)", src: "RG/README:14" },
              { text: "LangGraph — 오케스트레이션은 자체 루프", src: "RG/README:68" },
            ],
          },
        },
      ],
    },
    {
      label: "성공 지표와 측정 설계",
      blocks: [
        {
          type: "numbers",
          items: [
            { value: "28/28 · 0/9", label: "L1 단독 — 위반 검출 · 정상 오탐 (픽스처 37건, LLM 0회)", src: "RG/README:24" },
            { value: "18/18 · 1/15", label: "L2 단독 — 위반 검출 · 정상 오탐, 모순쌍 검출은 9/12 (판정 픽스처 11건 × 3회)", src: "RG/README:25" },
            { value: "90/90", label: "파이프라인 허용 판정 일치 (골든셋 30건 × 3회)", src: "RG/README:26" },
            { value: "2/15", label: "미끼 문의의 기각 재현 — 값 날조 사유는 0/15, 목표를 두지 않는 관측값", src: "RG/README:27" },
          ],
        },
        {
          type: "paragraph",
          text: "숫자가 말하지 않는 것도 함께 적었다 — L1·L2 값은 직접 만든 고정 픽스처의 통과율이고 처음 보는 입력에 대한 성능이 아니다. 파이프라인 일치는 최종 상태와 사유가 허용 집합에 드는지만 보며, 답변 내용의 사실 정확도는 채점하지 않는다.",
          src: "RG/README:24-26",
        },
        {
          type: "numbers",
          items: [
            { value: "0.634 → 0.734", label: "질의 재작성 macro F1 — 한 단이 검색 총이익의 85.3% (정답 라벨 30건)", src: "RG/README:60" },
            { value: "$0.014493", label: "문의 1건 비용 — 판정이 그중 71.7%", src: "RG/README:61" },
            { value: "8.7~9.6초", label: "문의 1건 p50 지연", src: "RG/README:62" },
            { value: "0.5 ms", label: "L1 게이트 — L2 판정 한 층은 평균 8.4~10.1초", src: "RG/README:62" },
          ],
        },
        { type: "paragraph", variant: "asof", text: "게이트 수치는 2026-10-13 실측(확률 층은 3회) · 비용·지연은 2026-08-21 조건", src: "RG/README:20, 61-62" },
      ],
    },
    {
      label: "구현",
      blocks: [
        {
          type: "chips",
          items: [{ text: "Python 3.13" }, { text: "FastAPI" }, { text: "Postgres" }, { text: "pgvector" }, { text: "sqlglot" }, { text: "OpenAI" }, { text: "Anthropic" }],
        },
        {
          type: "features",
          items: [
            {
              text: "확률적인 부분(의도 해석·질의 재작성·SQL 생성·초안·L2 판정)과 결정론적인 부분(접수·조회·근거 채택·L1·루프 상한)을 노드 단위로 분리",
              src: "RG/README:58",
            },
            { text: "read-only text-to-SQL — sqlglot AST 검증" },
            { text: "기각 → 사유 피드백 → 재생성 → 통과 루프가 매 실행 재현", src: "RG/problem.md:170-172" },
          ],
        },
        {
          type: "numbers",
          items: [{ value: "2,268", label: "오프라인 테스트 통과 (2026-11-26, DB 통합 300건 제외)", src: "cli-demos/reply-gate-pytest.txt:39" }],
        },
        {
          type: "terminal",
          file: "reply-gate-l1-demo.full.txt",
          title: "L1 게이트 단독 — 서버도 DB도 API 키도 없이 (cli-demos/reply-gate-l1-demo.full.txt)",
        },
      ],
    },
    {
      label: "현재 상태와 다음",
      blocks: [
        {
          type: "paragraph",
          variant: "todo",
          text: '마지막 실측은 2026-10-13. 그 조건은 승격 기준선과 조건 지문 네 칸이 달라 회귀 가드가 "대조 불가"를 냈고, 기준선 재등재는 하지 않았다.',
          src: "RG/README:44-45",
        },
        {
          type: "paragraph",
          variant: "todo",
          text: "다음 측정을 위한 별도 평가 파일럿(24가족·48사례, 개발 16 · 보류 8가족)을 준비했다. 정답은 사람의 독립 검토 전이고 실제 모델 품질은 아직 재지 않았다.",
          src: "RG/docs/evaluation-pilot.md:3-6 · RG/docs/tracking/status.md",
        },
        {
          type: "paragraph",
          variant: "todo",
          text: "사이클 5(2026-08)는 풀셋 라이브 3회(90건)로 승격 기준선을 등재하고 단계별 지연·캐시 토큰을 처음 실측했다. 앞의 네 사이클은 매번 문제를 다시 규정했지만, 이 실측은 문제정의 1~5절의 어떤 문장도 뒤집지 않았다.",
          src: "RG/README:806-807 · RG/problem.md:300-302",
        },
      ],
    },
  ],
};
