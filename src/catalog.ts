import type { Screen } from './mobile/MobileShell';
export type Platform = 'mobile' | 'web' | 'windows' | 'macos';
export const platforms: { id:Platform; label:string; mark:string; note:string }[] = [
  { id:'web', label:'Web', mark:'01', note:'반응형 레이아웃 · 브라우저 탐색 · 키보드 포커스' },
  { id:'mobile', label:'Mobile', mark:'02', note:'터치 · 안전 영역 · 화면 전환' },
  { id:'windows', label:'Windows', mark:'03', note:'창 크기 · Ctrl 단축키 · 시스템 메뉴' },
  { id:'macos', label:'macOS', mark:'04', note:'메뉴바 · ⌘ 단축키 · 설정 창' },
];
export const components: { id:Screen; name:string; english:string; description:string; node:string; behavior:string[] }[] = [
  { id:'home',name:'공통 모바일 셸',english:'App Shell',description:'앱의 시작을 하나의 일관된 구조로. 메뉴, 검색, 설정과 교체 가능한 콘텐츠 영역을 담았습니다.',node:'107:27',behavior:['햄버거 버튼으로 드로어를 열고 배경 터치·Esc로 닫습니다.','검색·설정 버튼으로 이동하고 뒤로가기로 돌아옵니다.','앱 제목과 본문을 교체해 다른 앱에도 재사용할 수 있습니다.'] },
  { id:'menu',name:'내비게이션 드로어',english:'Navigation Drawer',description:'핵심 목적지로 빠르게 이동하는 288px 드로어. 배경 딤과 포커스 이동을 함께 제공합니다.',node:'111:62',behavior:['북마크·퀴즈는 목적지 이동을 확인하는 샘플 화면입니다.','광고 보상은 모의 처리 상태를 확인할 수 있습니다.','배경 터치·Esc로 닫으며 Tab 포커스가 드로어 안에서 이동합니다.'] },
  { id:'search',name:'검색',english:'Search',description:'한자, 훈음, 독음, 단어로 찾는 검색 패턴. 입력 전 안내부터 결과와 재시도까지 연결했습니다.',node:'111:119',behavior:['愛, 사랑, ai, 山, 사람을 입력해 샘플을 검색합니다.','입력 중 이전 요청은 취소해 최신 결과만 표시합니다.','상태 선택에서 로딩·빈 결과·오류와 재시도를 확인합니다.'] },
  { id:'settings',name:'설정',english:'Settings',description:'언어와 화면 테마는 앱 전체에 즉시 반영됩니다. 공통 설정과 앱별 확장 영역을 구분했습니다.',node:'111:130',behavior:['시스템·한국어·日本語·English 중 하나를 선택합니다.','시스템·라이트·다크 테마를 선택하고 기기 테마 변경을 따릅니다.','선택은 로컬 저장되며 새로고침 후에도 유지됩니다.'] },
  { id:'support',name:'개발자 응원하기',english:'Support',description:'광고 제거, 보상형 광고, 후원과 구매 복원의 공통 패턴. 실제 과금 없이 흐름을 체험합니다.',node:'115:252',behavior:['상품을 선택하고 데모 실행을 눌러 진행합니다.','성공·취소·실패 시나리오를 선택해 결과를 확인합니다.','실패에서는 재시도하고 진행 중에도 취소할 수 있습니다.'] },
  { id:'guide',name:'사용 안내',english:'Usage Guide',description:'읽기에 집중할 수 있는 긴 본문 화면. 시안의 안내 문구와 스크롤 구조를 유지했습니다.',node:'115:309',behavior:['본문만 스크롤되고 뒤로가기 헤더는 유지됩니다.','언어 설정에 맞춰 안내 문구가 변경됩니다.','뒤로가기로 설정 화면에 돌아옵니다.'] },
  { id:'about',name:'앱 정보',english:'About',description:'앱과 콘텐츠 버전, 연락처, 이용 안내를 한곳에. 복사 동작은 완료 알림까지 연결했습니다.',node:'115:321',behavior:['문의 이메일·개발자 홈페이지 주소를 복사합니다.','콘텐츠 오류 제보 양식을 복사하며 자동 전송하지 않습니다.','출처·라이선스·개인정보 안내는 이 데모의 내용을 설명합니다.'] },
];
export function componentFor(screen: Screen) { return components.find(c => c.id === screen) ?? components.find(c => c.id === (['sources','licenses','privacy'].includes(screen) ? 'about' : 'menu'))!; }
export const figmaLink = (node: string) => `https://www.figma.com/design/nz3Q98vTehRnIttVhNzS2a/icon?node-id=${node.replace(':','-')}`;
