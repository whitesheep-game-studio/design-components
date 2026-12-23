import { useId, useState } from 'react';
import { Icon } from '../Icon';
import { DeviceStage, IconButton, KANJI, KanjiDetail, KanjiList, Segmented, TabBar } from './Foldable';

type Pose = 'closed' | 'closedLand' | 'open' | 'book' | 'portrait';
const POSES: { value: Pose; label: string }[] = [
  { value: 'closed', label: '닫힘' },
  { value: 'closedLand', label: '닫힘 가로' },
  { value: 'open', label: '펼침' },
  { value: 'book', label: '반쯤 접힘' },
  { value: 'portrait', label: '펼침 세로' },
];
/** 논리 해상도(pt). 바깥 1398×2034px, 안쪽 2670×1878px @3x. */
const SIZE: Record<Pose, [number, number]> = { closed: [466, 678], closedLand: [678, 466], open: [890, 626], book: [890, 626], portrait: [626, 890] };

/**
 * 아이폰 듀오(Apple HIG "Designing for iPhone Duo", 2026-09).
 * 바깥 화면과 안쪽 가로에서는 다이내믹 아일랜드·상태·도구 막대·탭 막대가 세로 레일에 모인다. 레일은 카메라를 따라간다
 * (닫힘 가로에서 카메라가 왼쪽이면 왼쪽). 안쪽 세로만 가로 막대. 근거: Apple "Adjusting bar behavior on iPhone Duo".
 * 닫으면 한 단계(목록 또는 상세), 펴면 두 단계를 나란히. 접고 펴도 선택과 상태는 그대로.
 */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  const [pose, setPose] = useState<Pose>(thumb ? 'open' : 'closed');
  const [sel, setSel] = useState(0);
  const [detail, setDetail] = useState(false);
  const [tab, setTab] = useState(0);
  const [saved, setSaved] = useState<Set<number>>(new Set([1]));
  const [timer, setTimer] = useState(false);
  const [alert, setAlert] = useState(false);
  const alertId = useId();
  const [w, h] = SIZE[pose];
  const k = KANJI[sel];
  const isSaved = saved.has(sel);
  const toggleSave = () => setSaved((s) => (s.has(sel) ? new Set([...s].filter((x) => x !== sel)) : new Set([...s, sel])));
  const single = pose === 'closed' || pose === 'closedLand';
  const rail = pose !== 'portrait';
  const select = (i: number) => (setSel(i), setDetail(true));

  const tools = (
    <>
      {single && detail && <IconButton icon="chevron_left" label="목록으로" onClick={() => setDetail(false)} />}
      <IconButton icon="bookmark" label={isSaved ? '북마크 해제' : '북마크'} filled={isSaved} onClick={toggleSave} />
      {/* 도구 항목에 줄임표 아이콘을 쓰지 않는다(시스템 넘침 버튼과 헷갈림). */}
      <IconButton icon="delete" label="단어장에서 빼기" onClick={() => setAlert(true)} />
    </>
  );
  const listHeader = (
    <div className="fd-list-head">
      <h3>{tab === 0 ? '학습' : ['학습', '복습', '검색', '설정'][tab]}</h3>
      <label className="fd-search">
        <Icon name="search" size={18} />
        <input placeholder="한자 검색" aria-label="한자 검색" />
      </label>
    </div>
  );
  const detailPane = (
    <KanjiDetail k={k}>
      <button type="button" className="fd-btn" aria-pressed={timer} onClick={() => setTimer((v) => !v)}>
        <Icon name="timer" size={20} />
        {timer ? '집중 타이머 끄기' : '집중 타이머 시작'}
      </button>
    </KanjiDetail>
  );

  return (
    <div className="fd-root">
      <Segmented label="기기 자세" value={pose} options={POSES} onChange={(p) => (setPose(p), setAlert(false))} />
      <DeviceStage w={w} h={h} label={`아이폰 듀오 ${POSES.find((p) => p.value === pose)!.label}`}>
        <div className={`duo duo-${pose}`}>
          {!rail && (
            <header className="duo-topbar">
              <span className="duo-status">9:41</span>
              <h3>{k.name}</h3>
              <span className="duo-top-tools">{tools}</span>
            </header>
          )}
          <main className="duo-main">
            {single ? (
              detail ? (
                detailPane
              ) : (
                <KanjiList selected={sel} onSelect={select} header={listHeader} />
              )
            ) : (
              <>
                <KanjiList selected={sel} onSelect={setSel} header={listHeader} />
                {pose === 'book' && <span className="fd-fold" aria-hidden="true" />}
                {detailPane}
              </>
            )}
          </main>
          {rail ? (
            <aside className="duo-rail" aria-label="시스템과 앱 컨트롤">
              <span
                className={`duo-island${timer ? ' is-live' : ''}`}
                role={timer ? 'status' : undefined}
                aria-label={timer ? '집중 타이머 진행 중 24분 남음' : undefined}
              >
                <i className="duo-camera" />
                {timer && (
                  <>
                    <Icon name="timer" size={16} />
                    <b>24</b>
                  </>
                )}
              </span>
              <span className="duo-status is-vertical" aria-hidden="true">
                9:41
                <i className="duo-battery" />
              </span>
              <div className="duo-tools" role="toolbar" aria-label="도구" aria-orientation="vertical">
                {tools}
              </div>
              <TabBar vertical tab={tab} onTab={setTab} />
            </aside>
          ) : (
            <TabBar tab={tab} onTab={setTab} />
          )}
          {alert && (
            <div className={`duo-alert-layer${pose === 'book' ? ' is-trailing' : ''}`}>
              <div className="duo-alert" role="alertdialog" aria-modal="true" aria-labelledby={alertId}>
                <b id={alertId}>단어장에서 뺄까요?</b>
                <p>{k.ch} 를 오늘 복습 목록에서 뺍니다.</p>
                <div>
                  <button type="button" onClick={() => setAlert(false)}>
                    취소
                  </button>
                  <button type="button" className="is-danger" autoFocus onClick={() => setAlert(false)}>
                    빼기
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </DeviceStage>
      <p className="fd-caption">
        {pose === 'closed' && '바깥 5.4″ 466×678pt · compact 폭 · 한 단계만 · 컨트롤은 카메라 쪽 세로 레일'}
        {pose === 'closedLand' && '바깥 가로 678×466pt · 카메라가 왼쪽이면 레일도 왼쪽(레일은 카메라를 따라간다)'}
        {pose === 'open' && '안쪽 7.6″ 890×626pt · regular 폭 · 목록+상세 · 목록 검색은 목록 위, 상세 동작은 레일'}
        {pose === 'book' && '반쯤 접힘 · 접힘 영역을 비우고 두 칸을 같은 폭으로 · 알림은 뒤쪽 절반으로 이동'}
        {pose === 'portrait' && '안쪽 세로 626×890pt · 세로 공간이 충분해 위·아래 가로 막대로 돌아온다'}
      </p>
    </div>
  );
}
