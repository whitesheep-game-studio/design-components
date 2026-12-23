import { useEffect, useRef } from 'react';
import type { MouseEvent, PointerEvent } from 'react';

/*
 * 손을 따라 움직이는 화면의 공용 물리(WSDS 1.7.0 유동 동작).
 * 값은 design-system tokens/primitives/motion.json 의 spring·gesture 와 같다.
 */
export const SPRING = {
  /** 버튼·키보드로 시작한 이동. 넘침 없음. */
  settle: { damping: 1, response: 0.35 },
  /** 손에 속도가 있을 때만. 살짝 넘친다. */
  momentum: { damping: 0.8, response: 0.3 },
} as const;
const DRAG_THRESHOLD = 10;
const DECELERATION = 0.998;
const RUBBER_BAND = 0.55;
/** 속도를 재는 구간(ms). 멈췄다 놓으면 속도가 0이 된다. */
const VELOCITY_WINDOW = 100;

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** 관성으로 도착할 자리. velocity 는 px/s. */
export const project = (position: number, velocity: number) => position + ((velocity / 1000) * DECELERATION) / (1 - DECELERATION);

/** 범위를 넘으면 점점 덜 따라오게 한다. size 는 움직이는 방향의 크기. */
export function rubberBand(value: number, min: number, max: number, size: number): number {
  const edge = value < min ? min : value > max ? max : value;
  const over = Math.abs(value - edge);
  if (!over || size <= 0) return edge;
  return edge + Math.sign(value - edge) * ((over * size * RUBBER_BAND) / (size + RUBBER_BAND * over));
}

export const nearest = (value: number, points: number[]) => points.reduce((best, p) => (Math.abs(p - value) < Math.abs(best - value) ? p : best));

export class Spring {
  value: number;
  velocity = 0;
  private frame = 0;
  private render: (value: number) => void;

  constructor(value: number, render: (value: number) => void) {
    this.value = value;
    this.render = render;
  }

  stop() {
    cancelAnimationFrame(this.frame);
    this.frame = 0;
  }

  /** 끄는 동안처럼 값을 바로 놓는다. */
  set(value: number) {
    this.stop();
    this.velocity = 0;
    this.value = value;
    this.render(value);
  }

  /** 지금 값과 속도에서 목표로 간다. 움직이는 중에 다시 부르면 그 자리에서 방향만 바꾼다. */
  to(target: number, { velocity = this.velocity, spring = SPRING.settle, precision = 0.5, onRest }: { velocity?: number; spring?: { damping: number; response: number }; precision?: number; onRest?: () => void } = {}) {
    this.stop();
    if (prefersReducedMotion()) {
      this.set(target);
      onRest?.();
      return;
    }
    this.velocity = velocity;
    const stiffness = (2 * Math.PI / spring.response) ** 2;
    const friction = (4 * Math.PI * spring.damping) / spring.response;
    let last = performance.now();
    const tick = (now: number) => {
      // 탭을 떠났다 돌아온 뒤 한 번에 튀지 않게 한 프레임을 64ms로 제한한다.
      let left = Math.max(0, Math.min(now - last, 64)) / 1000;
      last = now;
      while (left > 0) {
        const dt = Math.min(left, 0.004);
        this.velocity += (stiffness * (target - this.value) - friction * this.velocity) * dt;
        this.value += this.velocity * dt;
        left -= dt;
      }
      if (Math.abs(target - this.value) < precision && Math.abs(this.velocity) < precision * 20) {
        this.set(target);
        onRest?.();
        return;
      }
      this.render(this.value);
      this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }
}

/** 컴포넌트가 사는 동안 하나만 쓰는 스프링. render 에서 style 을 직접 바꿔 다시 그리기를 피한다. */
export function useSpring(initial: number, render: (value: number) => void): Spring {
  const latest = useRef(render);
  latest.current = render;
  const spring = useRef<Spring | null>(null);
  spring.current ??= new Spring(initial, (value) => latest.current(value));
  useEffect(() => () => spring.current?.stop(), []);
  return spring.current;
}

type Drag = {
  axis: 'x' | 'y';
  /** 끌기로 정해진 순간. 움직이던 것을 멈추고 현재 위치를 돌려준다. */
  onStart: () => number;
  onMove: (position: number) => void;
  /** velocity 는 px/s. */
  onEnd: (position: number, velocity: number) => void;
};

/**
 * 한 방향 끌기. 10px 를 넘으면 방향을 정하고, 반대 방향이면 브라우저 스크롤에 맡긴다.
 * 끈 뒤에 따라오는 click 은 막는다. 붙이는 요소에 touch-action(pan-y / pan-x / none)을 준다.
 */
export function useDrag({ axis, onStart, onMove, onEnd }: Drag) {
  const state = useRef<{ id: number; x: number; y: number; base: number | null; origin: number; trail: { p: number; t: number }[] } | null>(null);
  const dragged = useRef(false);

  const end = (event: PointerEvent, cancelled: boolean) => {
    const s = state.current;
    if (!s || s.id !== event.pointerId) return;
    state.current = null;
    if (s.base === null) return;
    // click 은 pointerup 바로 뒤에 온다. 그 뒤의 키보드 실행까지 막지 않게 되돌린다.
    setTimeout(() => { dragged.current = false; });
    const now = event.timeStamp;
    const recent = s.trail.filter((point) => now - point.t <= VELOCITY_WINDOW);
    const first = recent[0];
    const last = recent[recent.length - 1];
    const span = first ? now - first.t : 0;
    const velocity = cancelled || !first || span < 1 ? 0 : ((last.p - first.p) / span) * 1000;
    const p = s.trail[s.trail.length - 1].p;
    onEnd(s.base + p - s.origin, velocity);
  };

  return {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      dragged.current = false;
      if (!event.isPrimary || event.button !== 0) return;
      state.current = { id: event.pointerId, x: event.clientX, y: event.clientY, base: null, origin: 0, trail: [] };
    },
    onPointerMove: (event: PointerEvent<HTMLElement>) => {
      const s = state.current;
      if (!s || s.id !== event.pointerId) return;
      const p = axis === 'x' ? event.clientX : event.clientY;
      if (s.base === null) {
        const dx = Math.abs(event.clientX - s.x);
        const dy = Math.abs(event.clientY - s.y);
        if (Math.max(dx, dy) < DRAG_THRESHOLD) return;
        if ((axis === 'x') !== dx > dy) { state.current = null; return; }
        event.currentTarget.setPointerCapture(event.pointerId);
        dragged.current = true;
        s.base = onStart();
        s.origin = p;
      }
      s.trail.push({ p, t: event.timeStamp });
      if (s.trail.length > 20) s.trail.shift();
      onMove(s.base + p - s.origin);
    },
    onPointerUp: (event: PointerEvent<HTMLElement>) => end(event, false),
    onPointerCancel: (event: PointerEvent<HTMLElement>) => end(event, true),
    onClickCapture: (event: MouseEvent) => {
      if (!dragged.current) return;
      dragged.current = false;
      event.preventDefault();
      event.stopPropagation();
    },
  };
}
