export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const site = {
  title: "Seungyoon Lee — Portfolio",
  name: "SEUNGYOON LEE",
  logo: { text: "SEUNGYOON LEE", dot: "." },
  nav: [
    { id: "intro", label: "INTRO" },
    { id: "about", label: "ABOUT" },
    { id: "skills", label: "SKILLS" },
    { id: "projects", label: "PROJECTS" },
    { id: "contact", label: "CONTACT" },
  ],
  navAria: "주요 메뉴",
  theme: { toLight: "밝은 테마로 전환", toDark: "어두운 테마로 전환" },
  menu: { open: "메뉴 열기", close: "메뉴 닫기" },
  hero: {
    kicker: { name: "SEUNGYOON LEE", year: "2026" },
    title: { line1: "AI", line2: "BUILDER", dot: "." },
    sub: "PORTFOLIO",
    ko: "AI를 써서 제품과 업무 도구를 만드는 개발자입니다.",
    lead: {
      before: "등산 앱 ",
      strong: "올라봄",
      after:
        "을 혼자 기획해 2026년 11월 30일 App Store에 출시했습니다. 코드는 제가 쓰지 않고 Claude Code와 Codex에 맡깁니다. 풀어야 할 문제와 완료 기준을 정하고, 실제 휴대폰으로 확인해 판단하는 일은 제가 합니다. 구직에 쓰려고 AI 에이전트와 만든 채용공고 자동화(공고 찾기와 서류 초안 준비)는 개인 자료를 뺀 공용판으로 공개했습니다. 다른 사람이 써 본 기록은 아직 없습니다.",
      src: "출시 — App Store 1.0.0 (2026-11-30) · 공개 — github.com/sylee29/job-posting-automation (2026-12-29)",
    },
    cta: [
      { label: "작업 보기", href: "#projects", style: "accent" },
    ],
    scrollDown: { label: "SCROLL DOWN", aria: "아래로 스크롤", href: "#about" },
  },
  sections: {
    about: { num: "01", title: "ABOUT" },
    skills: {
      num: "02",
      title: "SKILLS",
      lead: "무엇을 만들지는 제가 정하고, 코드는 AI 에이전트가 씁니다. ‘제품’은 제가 결정하는 일, ‘구현’은 만들 때 쓴 기술입니다.",
    },
    projects: {
      num: "03",
      title: "PROJECTS",
      lead: '작업 6개. 카드 제목이나 "자세히 보기"를 누르면 상세가 열립니다.',
    },
    contact: {
      num: "04 · CONTACT",
      title: "코드 리뷰와 사용자 피드백으로 제품을 개선하는 팀을 찾고 있습니다.",
      email: { label: "이메일 보내기", href: "mailto:sy3097@gmail.com" },
    },
  },
  footer: {
    copyright: "© 2026 Seungyoon Lee",
  },
  modal: { close: "닫기", more: "자세히 보기", galleryAria: "프로젝트 갤러리", galleryRole: "갤러리" },
} as const;
