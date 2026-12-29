export type Tile = { mark: string; markClass: string; name: string; sub: string };

export const skills: { title: string; tiles: Tile[] }[] = [
  {
    title: "제품",
    tiles: [
      { mark: "Rs", markClass: "m-rs", name: "문제 정의·리서치", sub: "스토어 리뷰 분류, 경쟁 상품·키워드 조사" },
      { mark: "Kp", markClass: "m-kp", name: "지표 설계", sub: "추천 순위 전후 비교, 반복 실험 일관성" },
      { mark: "Sc", markClass: "m-sc", name: "범위 결정", sub: "판단 기준, 다음 버전으로 미룬 기능 목록" },
      { mark: "Dr", markClass: "m-dr", name: "의사결정 기록", sub: "문제 정의 문서, 결정 기록" },
    ],
  },
  {
    title: "구현",
    tiles: [
      { mark: "TS", markClass: "m-ts", name: "TypeScript", sub: "올라봄 · 취업핏 · Second Brain" },
      { mark: "RN", markClass: "m-rn", name: "Expo / React Native", sub: "올라봄" },
      { mark: "Py", markClass: "m-py", name: "Python", sub: "reply-gate · guard-ledger · Second Brain · 채용공고 자동화" },
      { mark: "SB", markClass: "m-sb", name: "Supabase · Postgres/PostGIS", sub: "올라봄" },
      { mark: "AI", markClass: "m-llm", name: "LLM 평가·RAG", sub: "reply-gate · guard-ledger · Second Brain · 취업핏" },
      { mark: "Ag", markClass: "m-llm", name: "AI 코딩 에이전트", sub: "Claude Code · Codex — 완료 기준, 교차 검토, 실기기 확인" },
    ],
  },
];
