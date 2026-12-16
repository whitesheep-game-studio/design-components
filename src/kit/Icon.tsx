import { icons } from './icons.generated';

export type IconName = keyof typeof icons;
export type IconProps = {
  name: IconName;
  /** 한 변 길이(px). 기본 24. */
  size?: number;
  /** 채운 모양. 선택된 탭·찜처럼 "켜진" 상태에 쓴다. */
  filled?: boolean;
  /** 주면 이미지로 읽힌다. 없으면 장식으로 숨긴다. */
  title?: string;
  className?: string;
};

/** Material Symbols 아이콘. 색은 글자색(currentColor)을 따른다. */
export function Icon({ name, size = 24, filled = false, title, className }: IconProps) {
  return (
    <svg
      className={`ws-icon${className ? ` ${className}` : ''}`}
      width={size}
      height={size}
      viewBox="0 -960 960 960"
      fill="currentColor"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title && <title>{title}</title>}
      <path d={icons[name][filled ? 1 : 0]} />
    </svg>
  );
}
