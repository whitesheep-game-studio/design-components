import type { ComponentType } from 'react';

export type Platform = 'web' | 'mobile' | 'windows' | 'macos';

/**
 * 미리보기 틀.
 * phone 폰 화면 · browser 주소줄이 있는 브라우저 창 · canvas 여백만 있는 흰 판 ·
 * window 제목 표시줄이 있는 앱 창 · desktop 바탕 화면만(데모가 창·메뉴 막대를 직접 그린다).
 */
export type FrameKind = 'phone' | 'browser' | 'canvas' | 'window' | 'desktop';

export type DemoProps = {
  /** 카탈로그 축소 미리보기. 겹쳐 뜨는 것은 처음부터 열린 모습으로 그린다. */
  thumb?: boolean;
};

export type KitItem = {
  /** 주소에 쓰는 이름. 같은 플랫폼 안에서 겹치지 않는 영문 소문자-하이픈. */
  id: string;
  /** 한글 이름. */
  name: string;
  /** 영문 이름. */
  english: string;
  /** 한두 문장 설명. */
  description: string;
  /** 동작 규칙 3~5줄. */
  behavior: string[];
  /** 규격 숫자 2~4개. 예: { value: '56', label: '높이' } */
  specs: { value: string; label: string }[];
  /** 접근성 규칙 2~4줄. */
  a11y: string[];
  /** 같은 이름의 다른 모양(칩으로 보인다). */
  variants?: string[];
  /** AI 에게 이 컴포넌트를 시킬 때 쓰는 한 줄 지시 예. */
  prompt: string;
  /** Design Board 사전에서 찾을 용어. */
  board?: string;
  /** 컴포넌트 파일. src/kit 기준 경로. 예: 'mobile/BottomSheet.tsx' */
  source: string;
  /** 동작 예제. */
  Demo: ComponentType<DemoProps>;
  /** 미리보기 틀. 기본: mobile→phone, web→canvas, windows·macos→window */
  frame?: FrameKind;
  /** 틀 안쪽 높이(px). canvas 는 내용 높이를 따른다. */
  height?: number;
  /** canvas 축소 미리보기의 원래 폭(px). 작은 컴포넌트는 줄인다. 기본 640. */
  thumbWidth?: number;
  /** phone 틀의 기본 상태 표시줄을 빼고 데모가 다이내믹 아일랜드가 있는 상태 표시줄을 직접 그린다. */
  island?: boolean;
};

export type KitGroup = {
  platform: Platform;
  /** 묶음 이름. 사이드바 소제목으로 보인다. */
  group: string;
  /** 플랫폼 안에서 묶음 순서. */
  order: number;
  items: KitItem[];
};

export type KitEntry = KitItem & { platform: Platform; group: string };
