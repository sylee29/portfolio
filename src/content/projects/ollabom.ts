import type { Project } from "../types";
import { ollabomShots as s } from "../images";

const alt = {
  welcome: "올라봄 시작 화면: 오늘은 어떤 산을 만날까요, 카카오로 시작하기와 Apple로 계속하기 버튼, 약관 링크",
  map: "올라봄 지도 탭: 북한산 등산로 지도 위 현재 위치, 가장 가까운 인증 대상 봉우리 북한산 직선 91m, 기록 시작 버튼",
  courses: "올라봄 코스 탐색에서 한라산을 검색한 결과: 산 1개(한라산, 제주 제주시, 코스 5개, 정상 인증)와 코스 5개(관음사·영실·어리목탐방로 등, 공식·예약제·난이도 배지와 편도 거리·예상 시간)",
  mountainCourses: "올라봄 한라산 코스 비교: 제주 제주시 1947m, 정상 인증 가능 1봉, 코스 5개를 거리순으로 정렬한 목록(영실 5.9km·어리목 6.6km·돈내코 6.7km·관음사 8.3km·성판악 9.4km, 각 출발·도착 지점과 예상 시간, 관음사·성판악은 예약제 표시)",
  courseDetail: "올라봄 코스 상세: 성판악탐방로, 출발에서 백록담까지 지도 경로, 공식·예약제 배지, 편도 거리 9.4km, 예상 시간 4시간 20분, 산불 조심 기간 안내, 이 코스로 가기 버튼",
  recording: "올라봄 기록 중 화면: 북한산 지도 위에 경과 00:00:09, 거리 12m, 상승 2m, GPS ±12m, 정상 인증 촬영·일시정지·종료 버튼",
  paused: "올라봄 기록 일시정지 화면: 일시정지 중 시간과 거리가 멈춰 있어요, 재개와 종료 버튼",
  recordDetail: "올라봄 기록 상세: 북한산 2026.09.06, 정상 사진 위에 거리 9.840km, 시간 04:02:00, 상승 712m를 얹은 공유 카드, 사진 공유 버튼",
  certs: "올라봄 인증 모아보기: 100대명산 2/100 진행 바, 지금 인증하기와 인증 대상 찾기 버튼, 백운대·만경대·연주대 인증 사진 목록",
  recordList: "올라봄 내 기록 목록: 북한산 2026.09.06 9.840km 04:02:00 인증 2회, 관악산, 자유 기록",
  me: "올라봄 마이 탭: 등산 횟수 4회, 누적 거리 20.200km, 누적 상승 1252m, 100대명산 2/100, 내 기록·인증 모아보기·저장한 코스",
};

export const ollabom: Project = {
  slug: "ollabom",
  key: "ollabom",
  mono: "OB",
  title: "올라봄",
  titleEn: "OllaBom",
  period: "2026.07 —",
  kind: "개인 프로젝트",
  badges: [
    { text: "App Store 출시 · 운영 중", tone: "accent", pulse: true },
    { text: "대표 작업", tone: "wine" },
  ],
  description: "리뷰 19,602건으로 문제를 세 차례 고쳐 쓰고, 정상 인증·기록 하나로 범위를 좁혀 직접 만들고 App Store에 출시해 운영 중인 등산 앱",
  descriptionSrc: "OB/docs/0004:5-6 · OB/docs/0005:1 · App Store 1.0.0 (2026-11-30 출시)",
  links: [
    { kind: "external", label: "App Store", href: "https://apps.apple.com/kr/app/id6823413878" },
    { kind: "external", label: "ollabom.com", href: "https://ollabom.com" },
    { kind: "note", label: "비공개 저장소 · 면접 시 코드 공유" },
  ],
  chips: ["리서치", "지표 설계", "범위 결정", "Expo", "Supabase", "PostGIS", "공공데이터 · OSM"],
  featured: true,
  media: {
    card: {
      kind: "trio",
      shots: [
        { image: s.obRecording, alt: alt.recording },
        { image: s.obRecordDetail, alt: alt.recordDetail },
        { image: s.obCourseDetail, alt: alt.courseDetail },
      ],
      backdrop: s.obRecording,
      tag: "iOS 앱 화면 캡처",
    },
    /* user-flow order: login → map → explore → record → review */
    gallery: [
      { kind: "image", image: s.obWelcome, cap: "로그인", alt: alt.welcome },
      { kind: "image", image: s.obMap, cap: "지도 · 기록 시작", alt: alt.map },
      { kind: "image", image: s.obCourses, cap: "코스 탐색 · 검색", alt: alt.courses },
      { kind: "image", image: s.obMountainCourses, cap: "산별 코스 비교", alt: alt.mountainCourses },
      { kind: "image", image: s.obCourseDetail, cap: "코스 상세", alt: alt.courseDetail },
      { kind: "image", image: s.obRecording, cap: "기록 중", alt: alt.recording },
      { kind: "image", image: s.obPaused, cap: "일시정지", alt: alt.paused },
      { kind: "image", image: s.obRecordDetail, cap: "기록 상세 · 공유 카드", alt: alt.recordDetail },
      { kind: "image", image: s.obCerts, cap: "인증 모아보기", alt: alt.certs },
      { kind: "image", image: s.obRecordList, cap: "내 기록", alt: alt.recordList },
      { kind: "image", image: s.obMe, cap: "마이", alt: alt.me },
    ],
    note: "코스 검색·산별 코스 비교·코스 상세 3장은 실기기 캡처 (2026-12-03, TestFlight 1.0.1 빌드 16, 운영 카탈로그 데이터) · 나머지는 iOS 시뮬레이터 개발 빌드 캡처 (2026-12-02, 빌드 16과 같은 소스)로 실제 계정·실산행 기록이 아닌 예시 데이터 화면",
  },
  sections: [
    {
      label: "한 줄 요약",
      blocks: [
        {
          type: "paragraph",
          variant: "intro",
          text: "트랭글 유료화로 갈 곳을 잃은 등산객에게 기록·정상 인증·공유를 무료로 주는 앱. 2026-11-30 App Store에 출시해 운영 중이고, 운영자가 여는 동행 모임으로 사람을 남길 커뮤니티 탭은 준비 중이다.",
          src: "OB/README:3, 33",
        },
        { type: "paragraph", variant: "role", text: "역할 — 문제 정의 · 조사 · 설계 · 구현 · 검증 (1인)" },
      ],
    },
    {
      label: "문제와 근거",
      blocks: [
        {
          type: "bullets",
          items: [
            { text: "4사 한국어 스토어 리뷰 19,602건 수집·분석 (트랭글 10,941 · 램블러 4,720 · 더트레일 78 · 스트라바 3,863).", src: "OB/docs/0004:5-6, 26" },
            { text: "트랭글 구글플레이 월평균 별점 4.65(2024-06) → 1.22(2026).", src: "OB/docs/0002:12" },
            { text: "2024-07 개편 이후 1~2★ 1,145건의 불만 1·2위는 유료화·구독 반발 26.0%, 업데이트 퇴화·기능 삭제 23.7%.", src: "OB/docs/0002:60, 64-65" },
            { text: "유저가 트랭글을 쓴 이유(4~5★ 6,942건)의 핵심은 배지·레벨 게임화와 기록 누적. 그 둘을 유료화로 잠근 것이 붕괴의 직접 원인.", src: "OB/docs/0002:122, 136" },
            { text: "이주 캐스케이드: 트랭글 → 램블러 → 더트레일.", src: "OB/docs/0003:167" },
            { text: "타깃 규모: 최근 24개월 1~2★ 815건 중 452건이 유료화·탈퇴·갈아탐.", src: "OB/README:33" },
          ],
        },
        { type: "quote", text: '"불만의 1·2위는 기술이 아니라 신뢰다 — ①있던 기능을 없앤 개편 ②쌓아둔 내 기록을 인질로 잡은 과금."', src: "OB/docs/0002:13" },
        { type: "quote", text: '"트랭글 → 램블러 → 더트레일. 한국 등산 앱 유저는 지금 이동 중이고, 승자가 정해지지 않았다."', src: "OB/docs/0003:167" },
      ],
    },
    {
      label: "가설과 수정",
      blocks: [
        {
          type: "timeline",
          rows: [
            {
              label: "0차",
              text: '전국 공공 등산로를 깔고 유저 GPX로 증식하는 트래킹·발견 앱. 사용자 신고 "차별점이 약해 보인다" — 트랭글도 코스 DB가 있어 해자를 설명하지 못했다.',
              src: "OB/docs/0001:11-12",
            },
            {
              label: "1차",
              sub: "2026-08-24",
              text: '사용자 인터뷰 6라운드 뒤 "코스에 고정된 동행"으로 재정의. 상태는 가설 확정·근거 미확보, 검증 게이트 통과 전 앱 코드 금지.',
              src: "OB/docs/0001:1, 3-5",
              quote: { text: '"등산 모임에는 사람이 있는데 코스가 글로만 있고, 등산 앱에는 코스가 있는데 사람이 없다."', src: "OB/docs/0001:37-38" },
            },
            {
              label: "3차",
              sub: "2026-09-07~08",
              text: '리뷰 19,602건에서 "만나서 같이 운동하자"는 1건뿐 → 메인은 정상 인증·기록, 동행은 탭.',
              src: "OB/docs/0005:10-12",
              quote: {
                text: '"OllaOlla v1 = 전국 정상 인증·기록 앱(도구) + 운영자 직접 리딩 동행 탭(사람). "도구로 오게 하고, 사람으로 남긴다.""',
                src: "OB/docs/0005:20-21",
              },
            },
          ],
        },
      ],
    },
    {
      label: "반증 신호와 대응",
      blocks: [
        { type: "quote", text: '"15년, 10,941건, 한국 최대 등산 앱. "같이 갈 사람을 찾게 해달라"는 요구는 0건이다."', src: "OB/docs/0002:171" },
        {
          type: "bullets",
          items: [
            { text: '3사 15,739건에서 "같이 갈 사람 구하기" 1건(0.006%) vs "남의 기록 참고" 183건(1.16%) — 183 : 1.', src: "OB/docs/0003:16, 183" },
            { text: "표본의 한계도 함께 적었다: 리뷰어는 이미 산에 가는 헤비유저이고, 타깃인 입문자는 리뷰를 쓰지 않는다.", src: "OB/docs/0002:185" },
          ],
        },
        { type: "quote", text: '"판정: 반증도 확증도 아니다. 단, "트랭글 유저를 데려오면 된다"는 경로는 이 데이터로 확실히 닫혔다."', src: "OB/docs/0002:188" },
        { type: "paragraph", text: "대응 — 동행 가설을 버리지 않고 검증 시점을 출시 뒤로 미뤘다." },
        { type: "quote", text: '"정직한 평가: 동행 가설은 여전히 미검증이다. 이번 결정은 그 가설을 버린 게 아니라 검증 시점을 출시 뒤로 미룬 것이다."', src: "OB/docs/0005:15-16" },
      ],
    },
    {
      label: "결정 — 만든 것 / 안 만든 것",
      blocks: [
        { type: "subLabel", text: "판단 기준 — 표면별 둘", src: "OB/README:39-42" },
        {
          type: "table",
          widths: ["26%", "48%", "26%"],
          head: ["표면", "질문", "지표"],
          rows: [
            ["기록·인증·공유 카드", "트랭글 난민이 첫 주에 앱을 지우지 않게 하나?", "7일 리텐션"],
            ["동행 탭", "이번 주말 실제로 만나 걷는 산행을 한 건 더 만드나?", "성사된 모임 수"],
          ],
        },
        { type: "quote", text: '"둘 다 아니면 아무리 좋아 보여도 v2다."', src: "OB/README:42" },
        { type: "subLabel", text: "v2로 미룬 것", src: "OB/docs/0005:83-86" },
        {
          type: "chips",
          items: [
            { text: "배지·계급·랭킹" },
            { text: "월별·연별 통계" },
            { text: "앱 안 피드·게시판" },
            { text: "지도 레이어 다양화" },
            { text: "유저 개설권" },
            { text: "1:1 산행" },
            { text: "출발·하산 인증" },
            { text: "GPX 가져오기" },
            { text: "수요측 검증 (출시 후 광고)" },
          ],
        },
        { type: "subLabel", text: "v2에서 앞당긴 것 — 전국 산·코스", src: "OB/.dryforge/007/spec.md:7" },
        {
          type: "paragraph",
          text: "코스 데이터(표준 노선 ETL)는 v2로 미뤘다가 2026-11에 앞당겼다. 코스가 없는 산도 찾을 수 있게 하고, 같은 산에서 들머리·경유 길·도착점이 다른 코스를 비교할 수 있게 한다. 자료가 없거나 검증에서 탈락한 항목은 지어내서 채우지 않는다.",
          src: "OB/.dryforge/007/spec.md:7",
        },
        { type: "subLabel", text: "폐기한 것", src: "OB/docs/0001:99-101" },
        {
          type: "bullets",
          items: [
            { text: '"트래킹은 되는데 발견이 안 된다"는 문제 정의' },
            { text: "커버리지를 차별점으로 보는 시각" },
            { text: '"걸을 곳을 찾게 하거나, 걸은 걸 남기게 하나?"라는 판단 기준' },
          ],
        },
        { type: "subLabel", text: "경쟁사 무기도 같은 필터로 탈락" },
        { type: "paragraph", text: "더트레일 드론뷰(리뷰 33% 언급)는 우리 필터로는 아니오다.", src: "OB/docs/0003:15, 235-237" },
        { type: "quote", text: '"산행 후 자랑거리이지 이번 주말 산행을 만들지 않는다."', src: "OB/docs/0003:237" },
        { type: "subLabel", text: "스택도 점수표로" },
        {
          type: "paragraph",
          text: "80점 만점, 1인·6개월·백그라운드 위치·Android 먼저 가중 → Expo 64 · Kotlin 57 · Flutter 52. 처음엔 Kotlin을 골랐다가 같은 날 번복한 이유: 운영자 본인이 iPhone 사용자라 iOS가 먼저여야 했다.",
          src: "OB/docs/0005:60-76",
        },
      ],
    },
    {
      label: "성공 지표와 측정 설계",
      blocks: [
        {
          type: "bullets",
          items: [
            { text: "표면별 지표 2개 — 기록·인증·공유 카드는 7일 리텐션, 동행 탭은 성사된 모임 수.", src: "OB/README:39-40" },
            {
              text: "앱 사용 분석(Mixpanel)은 출시 전에 전부 걷어냈다(2026-11-02) — SDK·선택 동의·서버 분석 삭제 경로까지. 잃는 것도 적었다: 7일 리텐션은 무엇을 만들지 거르는 기준으로 쓰고, 출시 후 수치로 재지는 않기로 했다 — 외부 분석도, 서버 데이터(로그인·기록·인증 시각) 집계도 하지 않는다.",
              src: "OB/docs/0006:960-966",
            },
            { text: "동행 가설은 계획대로 미검증 상태로 출시했다. 커뮤니티(동행) 탭은 준비 중이다.", src: "OB/docs/0005:103" },
            { text: "광고 검증과 이용 지표는 수집 전이다(2026-12-03 기준)." },
            { text: '콜드스타트 대비 — 밀도 확보 설계를 처음부터 넣기로. 모임이 얇으면 "앱을 안 연다"가 된다.', src: "OB/docs/0003:229-233" },
          ],
        },
        {
          type: "quote",
          text: '"…아직 사용자가 많지 않아서여서도 그렇겠지만 등로 기록이 얇으니 램블러 같은 걸 따로 또 켜게 됩니다." — 더트레일 리뷰, 2026-05-10, 5★',
          src: "OB/docs/0003:138-141",
        },
      ],
    },
    {
      label: "직접 구현",
      blocks: [
        {
          type: "chips",
          items: [
            { text: "Expo" },
            { text: "React Native" },
            { text: "TypeScript" },
            { text: "expo-sqlite" },
            { text: "Supabase", sub: "Postgres + PostGIS, Auth, Storage, Edge Functions" },
            { text: "네이버 지도 SDK" },
            { text: "EAS Build / Update · TestFlight · App Store" },
          ],
        },
        {
          type: "features",
          items: [
            { text: "오프라인을 정상 경로로 설계 — 판정 시각은 촬영 시각, 좌표·반경은 판정 당시 snapshot으로 저장하고 하산 후 멱등 업로드" },
            { text: "반경 판정을 클라이언트 haversine + 서버 PostGIS `ST_DWithin`으로 이중 검사, 앱 카메라 즉석 촬영만 허용" },
            { text: "산행 규칙을 RN 의존 없는 순수 TS 패키지(`packages/hike-rules`)로 분리해 Node에서 테스트" },
            {
              text: "전국 카탈로그 — 산 8,751 · 코스 13,513(탐색 노출 산 8,695 · 코스 13,083). 선형은 OSM으로 만들고 이름·구간·거리는 공공데이터의 사실 정보만 쓴다. 이용 조건이 확인되지 않은 좌표선은 저장소·배포물에 넣지 않는다",
              src: "OB/data/README.md:238 · OB/docs/0006:1389",
            },
            {
              text: "실기기 피드백을 규칙으로 — 평지를 걷는데 상승이 24m 쌓이던 정지 드리프트를 이동 판정으로 잡고, 경과 시간을 운동·휴식으로 나누는 자동 휴식 감지를 넣었다",
              src: "OB/.dryforge/003/spec.md:7 · OB/docs/0006:680, 1031",
            },
            {
              text: "출시 뒤 첫 장애를 근본 수정으로 — 1.0.0에서 지인 기기의 카카오 로그인이 웹 추가 인증 단계에서 거부됐다. 원인으로 본 것은 매번 처음 보는 브라우저로 여는 웹 OAuth 구조다. 우회 대신 로그인 경로를 카카오 SDK(카카오톡 앱 간 로그인) + OIDC id_token 교환으로 바꿔 1.0.1에 담았다. 회원번호가 같아 기존 가입자는 같은 계정으로 이어진다. 실기기 카카오톡 로그인 확인은 아직이다",
              src: "OB/docs/0006:1474-1486",
            },
          ],
        },
        {
          type: "numbers",
          items: [
            { value: "176", label: "산행 규칙 테스트" },
            { value: "147", label: "기록 엔진 테스트" },
            { value: "63", label: "서버 migration (pgTAP 테스트 파일 38)" },
          ],
        },
        { type: "paragraph", variant: "asof", text: "2026-12-02 기준(1.0.1 빌드 16 소스) · 테스트 수는 실행 결과, migration은 파일 수" },
      ],
    },
    {
      label: "현재 상태와 다음",
      blocks: [
        {
          type: "paragraph",
          variant: "todo",
          text: "App Store 출시 · 운영 중 — 1.0.0 (15)가 2026-11-30부터 한국 App Store에서 무료로 제공되고 있다. 심사 전 점검에서 걸릴 만한 두 가지를 먼저 고쳤다: 위치 권한 사전 안내의 '나중에' 버튼을 없애 시스템 권한 창으로 바로 이어지게 했고, 아직 없는 기능을 예고하던 '동행 모임 준비 중' 문구를 앱에서 뺐다. 그 전에 운영 실계정 탈퇴 종단(10-20), 실기기 설치·로그인·탈퇴·재가입(11-04, build 10), 위치기반서비스사업 신고 수리(11-09)를 확인했다.",
          src: "App Store Connect 조회(2026-12-02) · OB/docs/0006:1459-1472 · OB/docs/0007:27, 169",
        },
        {
          type: "paragraph",
          variant: "todo",
          text: "지금 — 카카오 로그인을 SDK 방식으로 바꾼 1.0.1 (16)을 2026-12-02에 TestFlight 내부 테스트로 올리고 App Store 심사에 넣었다(심사 대기).",
          src: "App Store Connect 조회(2026-12-02) · OB/docs/0006:1474",
        },
        {
          type: "paragraph",
          variant: "todo",
          text: "아직인 것 — 실기기 30분 화면 잠금 기록, 4시간 실산행 검증, 1.0.1 실기기 카카오톡 로그인 확인. 커뮤니티(동행) 탭은 준비 중이고, 만들 때 신고·차단을 함께 넣는다. 광고 검증과 이용 지표는 수집 전이다.",
          src: "OB/docs/0007:23-24 · OB/docs/0006:1470, 1485 · OB/README:54",
        },
      ],
    },
  ],
};
