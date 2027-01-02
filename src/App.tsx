import { Fragment, useEffect, useState } from 'react';
import { components, platforms, componentFor } from './catalog';
import { screens, type Screen } from './mobile/MobileShell';
import { ShellPage } from './pages/ShellPage';
import { KitPage } from './pages/KitPage';
import { entriesFor, findEntry, groupsFor, type Platform, type KitEntry } from './kit';
import { Frame } from './kit/frames';

function grouped(p: Platform) {
  const sections = new Map<string, Array<{ id: string; name: string; english: string }>>();
  if (p === 'mobile') sections.set('앱 셸', components);
  for (const g of groupsFor(p)) sections.set(g.group, [...(sections.get(g.group) ?? []), ...g.items]);
  return [...sections];
}
function Tile({ item }: { item: KitEntry }) {
  const width = item.thumbWidth ?? (item.platform === 'mobile' ? 390 : 640);
  return (
    <article className="tile">
      <div className="crop" inert aria-hidden>
        <div
          style={{
            width,
            transform: 'translate(-50%,-50%) scale(' + (item.platform === 'mobile' ? 0.42 : 0.35) + ')',
          }}
        >
          <Frame
            entry={{
              ...item,
              height: item.platform === 'mobile' ? 396 : item.platform === 'web' ? item.height : 350,
            }}
            theme="light"
          >
            <item.Demo thumb />
          </Frame>
        </div>
      </div>
      <a href={'#/' + item.platform + '/' + item.id}>
        {item.name} <small>{item.english}</small>
      </a>
    </article>
  );
}
export function App() {
  const [hash, setHash] = useState(location.hash);
  const [query, search] = useState('');
  useEffect(() => {
    function change() {
      setHash(location.hash);
      search('');
      window.scrollTo(0, 0);
    }
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  const [, key, id] = hash.split('/');
  const platform = platforms.find((p) => p.id === key);
  const p = platform?.id;
  const shell = p === 'mobile' && screens.includes(id as Screen) ? (id as Screen) : null;
  const item = p ? findEntry(p, id) : undefined;
  const sections = p ? grouped(p) : [];
  return (
    <>
      <a
        className="skip-link"
        href="#main-content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main-content')?.focus();
        }}
      >
        본문으로 건너뛰기
      </a>
      <header className="site-header">
        <a className="brand" href="#/">
          <span className="brand-symbol">w.</span>
          <span>
            WhiteSheep <span className="brand-divider">/</span> <strong>Components</strong>
          </span>
        </a>
        <div className="header-links">
          <span className="version-tag">v0.2.0</span>
          <a href={import.meta.env.BASE_URL + 'flutter-gallery/'} target="_blank" rel="noreferrer">
            Flutter 갤러리 ↗
          </a>
          <a href={import.meta.env.BASE_URL + 'godot-gallery/'} target="_blank" rel="noreferrer">
            Godot 갤러리 ↗
          </a>
          <a href="https://github.com/whitesheep-game-studio/design-components">GitHub ↗</a>
        </div>
      </header>
      <aside className="sidebar">
        <div className="sidebar-heading">DESIGN LIBRARY</div>
        <nav aria-label="플랫폼">
          {platforms.map((x) => (
            <button
              key={x.id}
              className={'platform-link ' + (p === x.id ? 'active' : '')}
              onClick={() => (location.hash = '/' + x.id + '/overview')}
            >
              <span className="platform-number">{x.mark}</span>
              {x.label}
            </button>
          ))}
        </nav>
        {p && (
          <>
            <div className="sidebar-rule" />
            <input
              className="finder"
              type="search"
              aria-label="컴포넌트 찾기"
              placeholder="컴포넌트 찾기"
              value={query}
              onChange={(e) => search(e.target.value)}
            />
            <nav className="component-nav" aria-label="컴포넌트">
              {sections.map(([title, list]) => {
                const matches = list.filter((x) =>
                  (x.name + x.english + x.id).toLowerCase().includes(query.trim().toLowerCase()),
                );
                return matches.length ? (
                  <Fragment key={title}>
                    <strong>{title}</strong>
                    {matches.map((x) => (
                      <a key={x.id} className={x.id === id ? 'active' : ''} href={'#/' + p + '/' + x.id}>
                        {x.name}
                      </a>
                    ))}
                  </Fragment>
                ) : null;
              })}
            </nav>
          </>
        )}
      </aside>
      <main id="main-content" tabIndex={-1} className="main-content">
        <div className="breadcrumb">
          <a href="#/">Components</a>
          {platform && (
            <>
              {' '}
              / <a href={'#/' + p + '/overview'}>{platform.label}</a> /{' '}
              {shell ? componentFor(shell).english : (item?.english ?? 'Overview')}
            </>
          )}
        </div>
        {shell ? (
          <ShellPage screen={shell} />
        ) : item ? (
          <KitPage key={hash} item={item} />
        ) : platform ? (
          <>
            <h1>{platform.label}</h1>
            <p>{platform.note}</p>
            <p className="selection-guide">
              같은 목적의 컴포넌트 중 무엇을 쓸지는{' '}
              <a href="https://github.com/whitesheep-game-studio/design-system/blob/main/docs/04-patterns/component-selection.md" target="_blank" rel="noreferrer">
                WSDS 컴포넌트 선택 가이드 ↗
              </a>
              를 따릅니다. 알림 강도, 선택지 개수, 탐색 깊이별로 정리했습니다.
            </p>
            {sections.map(([title, list]) => (
              <section className="shelf" key={title}>
                <h2>{title}</h2>
                <div className="tiles">
                  {list.map((x) => {
                    const entry = findEntry(platform.id, x.id);
                    return entry ? (
                      <Tile key={x.id} item={entry} />
                    ) : (
                      <a className="tile" key={x.id} href={'#/mobile/' + x.id}>
                        {x.name} <small>{x.english}</small>
                      </a>
                    );
                  })}
                </div>
              </section>
            ))}
          </>
        ) : (
          <>
            <h1>WhiteSheep Components</h1>
            <p>플랫폼별 예제를 직접 조작하고 코드와 AI 구현 명세를 가져가세요.</p>
            <div className="collections">
              {platforms.map((x) => (
                <section key={x.id}>
                  <a href={'#/' + x.id + '/overview'}>
                    <small>
                      {x.mark} / {entriesFor(x.id).length}개 컴포넌트
                    </small>
                    <h2>{x.label} ↗</h2>
                    {x.note}
                  </a>
                  <div className="samples">
                    {{
                      mobile: ['bottom-sheet', 'card-grid'],
                      web: ['accordion', 'data-table'],
                      windows: ['content-dialog', 'navigation-pane'],
                      macos: ['sheet', 'preferences'],
                    }[x.id]
                      .map((id) => findEntry(x.id, id)!)
                      .map((entry) => (
                        <Tile key={entry.id} item={entry} />
                      ))}
                  </div>
                </section>
              ))}
            </div>
            {[
              {
                id: 'flutter',
                title: 'Flutter 위젯 갤러리',
                note: 'flutter-shared의 공유 위젯을 실제 Flutter Web으로 실행합니다. 상단에서 라이트·다크, 표준·E Ink·고대비, 한국어·영어·일본어를 바꿔 볼 수 있습니다.',
              },
              {
                id: 'godot',
                title: 'Godot 위젯 갤러리',
                note: 'godot-shared의 공유 위젯을 실제 Godot Web(스레드 없는 빌드)으로 실행합니다. 상단에서 표준·E Ink, 한국어·영어·일본어를 바꿔 볼 수 있습니다. 처음 열 때 엔진(약 40MB)을 내려받습니다.',
              },
            ].map((gallery) => (
              <section key={gallery.id} className="flutter-gallery" aria-labelledby={gallery.id + '-gallery-title'}>
                <h2 id={gallery.id + '-gallery-title'}>{gallery.title}</h2>
                <p>{gallery.note}</p>
                <div className="flutter-gallery-links">
                  {[
                    ['basic', '기본'],
                    ['frame', '화면 뼈대'],
                    ['input', '입력·선택'],
                    ['structure', '탐색·구조'],
                    ['data', '데이터·OS'],
                    ['plus', '일정·학습·소통'],
                    ['game', '게임 화면'],
                    ['work', '업무·상거래'],
                    ['learn', '학습 문제·성장'],
                    ['comms', '소통·업무 화면'],
                    ['dash', '대시보드'],
                    ['life', '생활·미디어'],
                    ['battle', '게임 전투·상점'],
                    ['biz', '업무 시스템'],
                    ['ai', 'AI 기능'],
                    ['place', '장소·예약·배송'],
                    ['billing', '결제·구독·계정'],
                    ['finance', '회계·금융'],
                    ['exam', '시험·자격증 학습'],
                    ['people', '인사·근태'],
                    ['stock', '재고·창고'],
                    ['support', '고객 상담'],
                    ['health', '건강·운동'],
                    ['travel', '여행·숙박'],
                    ['food', '음식 주문·배달'],
                    ['estate', '부동산'],
                    ['community', '커뮤니티 운영'],
                    ['clinic', '병원·진료'],
                    ['family', '육아·가족'],
                    ['studio', '음악·영상 제작'],
                    ['devtool', '개발자 도구'],
                    ['smarthome', '스마트홈'],
                    ['car', '자동차·충전'],
                    ['sport', '스포츠·경기'],
                    ['civic', '민원·공공 서비스'],
                    ['pet', '반려동물'],
                    ['fashion', '패션·뷰티'],
                    ['career', '채용·구직'],
                    ['event', '행사·티켓'],
                    ['farm', '농사·텃밭'],
                    ['library', '도서관·독서'],
                    ['music', '음악·악기'],
                    ['giving', '기부·봉사'],
                    ['legal', '법률·계약'],
                    ['moving', '이사·집수리'],
                    ['occasion', '결혼·경조사'],
                    ['lang', '언어 배우기'],
                    ['core', '기본 동작과 값'],
                    ['assist', '읽기와 고르기 도움'],
                    ['insure', '보험·보상'],
                    ['safety', '재난·안전'],
                    ['outdoor', '캠핑·등산'],
                    ['photo', '사진·앨범'],
                    ['cook', '요리·레시피'],
                    ['resale', '중고거래'],
                    ['classroom', '수업·교실'],
                    ['weather', '날씨'],
                    ['apt', '아파트 생활'],
                    ['ride', '택시·공유 이동'],
                    ['tv', '방송·영상'],
                    ['factory', '공장·현장'],
                    ['salon', '미용실·네일'],
                    ['laundry', '세탁'],
                    ['airport', '공항'],
                    ['museum', '박물관·전시'],
                    ['crm', '고객 관리'],
                    ['sales', '영업 관리'],
                    ['outsource', '외주 관리'],
                    ['trade', '무역 관리'],
                    ['ward', '병원 업무'],
                    ['logistics', '물류 관리'],
                    ['purchase', '구매 관리'],
                    ['costing', '원가 관리'],
                    ['staff', '인사 관리'],
                    ['attend', '근태 관리'],
                    ['storage', '재고 관리'],
                    ['project', '회의·프로젝트'],
                    ['survey', '설문·양식'],
                    ['campaign', '마케팅'],
                    ['store', '가게 운영'],
                    ['invest', '투자'],
                    ['elder', '어르신 돌봄'],
                    ['facility', '건물·시설 관리'],
                    ['lab', '연구·실험'],
                    ['news', '뉴스'],
                    ['site', '건설 현장'],
                    ['campus', '대학 생활'],
                    ['hotel', '호텔 운영'],
                    ['craft', '공예·만들기'],
                    ['daycare', '어린이집'],
                    ['pharmacy', '약국'],
                    ['garage', '자동차 정비소'],
                    ['theater', '영화관·공연장'],
                    ['bank', '은행 창구'],
                    ['post', '우체국·택배 접수'],
                    ['optic', '안경점'],
                    ['florist', '꽃집'],
                    ['pool', '수영장'],
                    ['bakery', '빵집'],
                    ['cafe', '카페 운영'],
                    ['vet', '동물병원'],
                    ['gym', '헬스장 운영'],
                    ['dental', '치과'],
                    ['portrait', '사진관'],
                    ['fuel', '주유소'],
                    ['parking', '주차장 운영'],
                    ['cleaning', '청소 업체'],
                    ['butcher', '정육점'],
                    ['fishmonger', '생선가게'],
                    ['ricecake', '떡집'],
                    ['sidedish', '반찬가게'],
                    ['pcroom', 'PC방'],
                    ['bowling', '볼링·당구장'],
                    ['studycafe', '스터디카페'],
                    ['gosiwon', '고시원'],
                    ['hanclinic', '한의원'],
                    ['kidscafe', '키즈카페'],
                    ['bathhouse', '찜질방·목욕탕'],
                    ['songroom', '노래방'],
                    ['driveschool', '운전학원'],
                    ['golfrange', '골프 연습장'],
                    ['printshop', '인쇄소'],
                    ['mending', '옷 수선집'],
                    ['hardware', '철물점·열쇠'],
                    ['stationery', '문구점'],
                    ['bikeshop', '자전거 수리점'],
                    ['schoolmeal', '학교 급식실'],
                    ['campground', '캠핑장 운영'],
                    ['groomshop', '애견 미용실'],
                    ['phonefix', '휴대폰 수리점'],
                    ['taekwondo', '태권도장'],
                    ['nailshop', '네일숍'],
                    ['funeralhall', '장례식장'],
                    ['foodtruck', '푸드트럭'],
                    ['aircon', '에어컨 설치·수리'],
                    ['pestcontrol', '해충 방역'],
                    ['postnatal', '산후조리원'],
                    ['wallfloor', '도배·장판'],
                    ['fishingboat', '낚싯배'],
                    ['greengrocer', '과일·채소 가게'],
                    ['skiresort', '스키장'],
                    ['climbgym', '실내 클라이밍장'],
                    ['apiary', '양봉장'],
                    ['riding', '승마장'],
                    ['greenhouse', '비닐하우스'],
                    ['fishfarm', '양식장'],
                    ['signshop', '간판 가게'],
                    ['woodshop', '목공소'],
                    ['weldshop', '용접·철공소'],
                    ['glassshop', '유리·창호 가게'],
                    ['scrapyard', '고물상·재활용장'],
                    ['carwash', '세차장'],
                    ['treecare', '조경·나무 손질'],
                    ['refuse', '쓰레기 수거·환경미화'],
                  ].map(([group, label]) => (
                    <a key={group} href={import.meta.env.BASE_URL + gallery.id + '-gallery/?group=' + group} target="_blank" rel="noreferrer">
                      {label} ↗
                    </a>
                  ))}
                </div>
              </section>
            ))}
          </>
        )}
        <footer className="site-footer">© WhiteSheep Game Studio</footer>
      </main>
    </>
  );
}
