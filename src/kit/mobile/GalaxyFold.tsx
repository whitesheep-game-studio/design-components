import { useState } from 'react';
import { Icon } from '../Icon';
import { DeviceStage, IconButton, KANJI, KanjiDetail, KanjiList, Segmented, TABS, TabBar } from './Foldable';

type Mode = 'cover' | 'main' | 'flex';
const MODES: { value: Mode; label: string }[] = [
  { value: 'cover', label: '커버 화면' },
  { value: 'main', label: '메인 화면' },
  { value: 'flex', label: 'Flex 모드' },
];
/** dp 근사값. 갤럭시 Z 폴드8 커버 5.5″ 10:16, 메인 7.6″ 4:3(가로). 실제 dp는 기기 밀도 설정에 따라 다르다. */
const SIZE: Record<Mode, [number, number]> = { cover: [412, 660], main: [880, 660], flex: [660, 880] };

/**
 * 갤럭시 Z 폴드(One UI 폴더블·대화면 가이드).
 * 커버: compact(600dp 미만) · 한 칸 · 아래 내비게이션 바. 메인: expanded(840dp 이상) · 내비게이션 레일 + 두 칸 50:50(폴더블 전용 비율).
 * Flex 모드(반쯤 접어 세움): 위 절반은 보기, 아래 절반은 조작.
 */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  const [mode, setMode] = useState<Mode>(thumb ? 'main' : 'cover');
  const [sel, setSel] = useState(0);
  const [detail, setDetail] = useState(false);
  const [tab, setTab] = useState(0);
  const [known, setKnown] = useState<Set<number>>(new Set());
  const [w, h] = SIZE[mode];
  const k = KANJI[sel];
  const next = (d: number) => setSel((i) => (i + d + KANJI.length) % KANJI.length);
  const isKnown = known.has(sel);
  const markKnown = () => setKnown((s) => new Set([...s, sel]));

  return (
    <div className="fd-root">
      <Segmented label="화면" value={mode} options={MODES} onChange={setMode} />
      <DeviceStage w={w} h={h} label={`갤럭시 Z 폴드 ${MODES.find((m) => m.value === mode)!.label}`}>
        <div className={`gf is-${mode}`}>
          <i className="gf-punch" aria-hidden="true" />
          <div className="gf-status" aria-hidden="true">
            <span>9:41</span>
            <span>
              <Icon name="signal_cellular_alt" size={14} />
              <Icon name="battery_full" size={14} />
            </span>
          </div>
          {mode === 'cover' && (
            <>
              <header className="gf-appbar">
                {detail ? <IconButton icon="arrow_back" label="목록으로" onClick={() => setDetail(false)} /> : null}
                <h3>{detail ? k.name : TABS[tab].label}</h3>
                <IconButton icon="search" label="검색" />
                <IconButton icon="more_vert" label="더 보기" />
              </header>
              <main className="gf-main">{detail ? <KanjiDetail k={k} /> : <KanjiList selected={sel} onSelect={(i) => (setSel(i), setDetail(true))} />}</main>
              <TabBar tab={tab} onTab={setTab} />
            </>
          )}
          {mode === 'main' && (
            <div className="gf-wide">
              <nav className="gf-rail" aria-label="주 메뉴">
                <button type="button" className="gf-fab" aria-label="단어 추가">
                  <Icon name="add" size={24} />
                </button>
                {TABS.map((t, i) => (
                  <button key={t.label} type="button" aria-current={i === tab ? 'page' : undefined} onClick={() => setTab(i)}>
                    <span className="fd-tab-icon">
                      <Icon name={t.icon} size={22} filled={i === tab} />
                    </span>
                    <span>{t.label}</span>
                  </button>
                ))}
              </nav>
              <KanjiList
                selected={sel}
                onSelect={setSel}
                header={
                  <div className="fd-list-head">
                    <h3>{TABS[tab].label}</h3>
                  </div>
                }
              />
              <KanjiDetail k={k}>
                <div className="fd-row">
                  <IconButton icon="volume_up" label="발음 듣기" />
                  <IconButton icon="bookmark" label="북마크" />
                </div>
              </KanjiDetail>
            </div>
          )}
          {mode === 'flex' && (
            <div className="gf-flex">
              <KanjiDetail k={k} big />
              <span className="fd-fold is-horizontal" aria-hidden="true" />
              <div className="gf-controls" role="group" aria-label="카드 조작">
                <p className="fd-caption">
                  {sel + 1} / {KANJI.length} · 외운 카드 {known.size}장
                </p>
                <div className="gf-control-row">
                  <button type="button" className="gf-round" aria-label="이전 카드" onClick={() => next(-1)}>
                    <Icon name="chevron_left" size={28} />
                  </button>
                  <button type="button" className="gf-round" aria-label="발음 듣기">
                    <Icon name="volume_up" size={28} />
                  </button>
                  <button type="button" className="gf-round" aria-label="다음 카드" onClick={() => next(1)}>
                    <Icon name="chevron_right" size={28} />
                  </button>
                </div>
                <div className="gf-control-row">
                  <button type="button" className="fd-btn is-tonal" onClick={() => next(1)}>
                    다시 볼래요
                  </button>
                  <button type="button" className="fd-btn" disabled={isKnown} onClick={() => (markKnown(), next(1))}>
                    <Icon name="check" size={20} />
                    {isKnown ? '외운 카드' : '외웠어요'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </DeviceStage>
      <p className="fd-caption">
        {mode === 'cover' && '커버 412×660dp(근사) · compact · 한 칸, 앱 바 + 아래 내비게이션 바'}
        {mode === 'main' && '메인 880×660dp(근사) · expanded · 내비게이션 레일 + 목록·상세 50:50, 접힘선에 칸 경계를 맞춤'}
        {mode === 'flex' && 'Flex 모드 · 접힘선 위는 보기(카드), 아래는 조작(이동·발음·외움). 접힘선에 버튼을 두지 않는다'}
      </p>
    </div>
  );
}
