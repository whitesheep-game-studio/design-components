import type { ReactNode } from 'react';
import type { FrameKind, KitEntry, Platform } from './types';
import './frames.css';

const rootClass: Record<Platform, string> = { mobile: 'wm', web: 'ww', windows: 'wn', macos: 'wx' };
const defaultFrame: Record<Platform, FrameKind> = { mobile: 'phone', web: 'canvas', windows: 'window', macos: 'window' };
const defaultHeight: Record<FrameKind, number | undefined> = { phone: 844, browser: 480, canvas: undefined, window: 440, desktop: 500 };

export type Theme = 'light' | 'dark';
/** 라이트·다크 위에 겹치는 선택 테마(themes/*.css). 없으면 기본 모양이다. */
export type Skin = 'modern';
export const skinPlatforms: Platform[] = ['mobile', 'web'];
export function frameOf(entry: Pick<KitEntry, 'platform' | 'frame'>): FrameKind {
  return entry.frame ?? defaultFrame[entry.platform];
}
export function heightOf(entry: Pick<KitEntry, 'platform' | 'frame' | 'height'>): number | undefined {
  return entry.height ?? defaultHeight[frameOf(entry)];
}

/** 컴포넌트 데모를 플랫폼에 맞는 틀 안에 그린다. 안쪽은 .ws 토큰 범위이고, position:fixed 는 틀 안에 갇힌다. */
export function Frame({ entry, theme, skin, children }: { entry: Pick<KitEntry, 'platform' | 'frame' | 'height' | 'english' | 'island'>; theme: Theme; skin?: Skin; children: ReactNode }) {
  const kind = frameOf(entry);
  const height = heightOf(entry);
  const root = `ws ${rootClass[entry.platform]} kit-view`;
  if (kind === 'phone') {
    return (
      <div className="kit-phone" data-theme={theme}>
        <div className={root} data-theme={theme} data-skin={skin} style={{ height }}>
          {!entry.island && <div className="kit-phone-status" aria-hidden="true"><span>9:41</span><i className="kit-phone-signal" /><i className="kit-phone-battery" /></div>}
          <div className="kit-phone-screen">{children}</div>
          <span className="kit-phone-home" aria-hidden="true" />
        </div>
      </div>
    );
  }
  if (kind === 'browser') {
    return (
      <div className="kit-browser" data-theme={theme}>
        <div className="kit-browser-bar" aria-hidden="true"><i /><i /><i /><span>whitesheep.studio</span></div>
        <div className={root} data-theme={theme} data-skin={skin} style={{ height }}><div className="kit-scroll">{children}</div></div>
      </div>
    );
  }
  if (kind === 'canvas') {
    return <div className={`${root} kit-canvas`} data-theme={theme} data-skin={skin} style={{ minHeight: height }}>{children}</div>;
  }
  if (kind === 'desktop') {
    return (
      <div className={`kit-desktop kit-desktop-${entry.platform}`} data-theme={theme}>
        <div className={`${root} kit-bare`} data-theme={theme} data-skin={skin} style={{ height }}>{children}</div>
      </div>
    );
  }
  return (
    <div className={`kit-desktop kit-desktop-${entry.platform}`} data-theme={theme}>
      <div className={`kit-window kit-window-${entry.platform}`} data-theme={theme}>
        {entry.platform === 'macos'
          ? <div className="kit-mac-title" aria-hidden="true"><i /><i /><i /><b>칸지결 Studio</b></div>
          : <div className="kit-win-title" aria-hidden="true"><span className="kit-win-app" /><b>칸지결 Studio</b><span className="kit-win-caption"><i className="min" /><i className="max" /><i className="close" /></span></div>}
        <div className={root} data-theme={theme} data-skin={skin} style={{ height }}><div className="kit-scroll">{children}</div></div>
      </div>
    </div>
  );
}
