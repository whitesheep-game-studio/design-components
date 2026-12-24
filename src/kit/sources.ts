// 코드 탭과 복사·ZIP 에 쓰는 원본. 필요할 때만 불러오도록 이 모듈은 동적 import 로 쓴다.
import { icons } from './icons.generated';
import type { Skin } from './frames';
import type { KitEntry } from './types';

const raw = import.meta.glob<string>(['./**/*.{ts,tsx,css}', '!./**/*.group.ts', '!./registry.ts', '!./index.ts', '!./sources.ts', '!./types.ts', '!./frames.*', '!./icons.generated.ts'], { eager: true, query: '?raw', import: 'default' });
const files = new Map(Object.entries(raw).map(([path, text]) => [path.replace(/^\.\//, ''), text]));

export type SourceFile = { path: string; text: string };

function resolve(from: string, spec: string): string | undefined {
  const parts = from.split('/').slice(0, -1);
  for (const part of spec.split('/')) {
    if (part === '.') continue;
    if (part === '..') parts.pop();
    else parts.push(part);
  }
  const base = parts.join('/');
  return [base, `${base}.tsx`, `${base}.ts`].find(candidate => files.has(candidate) || candidate === 'Icon.tsx');
}

function iconFile(used: string[]): string {
  const body = used.map(name => `  ${JSON.stringify(name)}: [${JSON.stringify(icons[name as keyof typeof icons][0])}, ${JSON.stringify(icons[name as keyof typeof icons][1])}],`).join('\n');
  return (files.get('Icon.tsx')?.replaceAll('\r\n','\n') ?? '')
    .replace("import { icons } from './icons.generated';\n", `// Material Symbols (Apache-2.0). 이 컴포넌트가 쓰는 아이콘만 담았다. [외곽선, 채움]\nconst icons = {\n${body}\n} as const;\n`);
}

/** 컴포넌트 하나를 그대로 실행하는 데 필요한 파일 전부(토큰·플랫폼 바탕·아이콘·공통 유틸, 고른 테마 포함). */
export function bundleFor(entry: KitEntry, skin?: Skin): SourceFile[] {
  const platformDir = entry.source.split('/')[0];
  const seen = new Set<string>();
  const order: string[] = [];
  const visit = (path: string) => {
    if (seen.has(path)) return;
    seen.add(path);
    const text = files.get(path);
    if (text === undefined) return;
    for (const match of text.matchAll(/import\s+(?:[^'"]*?\sfrom\s+)?['"](\.{1,2}\/[^'"]+)['"]/g)) {
      const target = resolve(path, match[1]);
      if (target) visit(target);
    }
    order.push(path);
  };
  visit(entry.source);
  const component = order.filter(path => path.startsWith(`${platformDir}/`) && path !== `${platformDir}/base.css`);
  const shared = order.filter(path => !component.includes(path) && path !== 'Icon.tsx' && path !== 'tokens.css' && path !== `${platformDir}/base.css`);
  const text = order.map(path => files.get(path) ?? '').join('\n');
  const used = Object.keys(icons).filter(name => new RegExp(`['"\`]${name}['"\`]`).test(text));
  const out: SourceFile[] = [
    ...component.sort((a, b) => Number(a.endsWith('.css')) - Number(b.endsWith('.css'))).map(path => ({ path: `ws/${path}`, text: files.get(path)! })),
    ...shared.map(path => ({ path: `ws/${path}`, text: files.get(path)! })),
  ];
  if (seen.has('Icon.tsx')) out.push({ path: 'ws/Icon.tsx', text: iconFile(used) });
  out.push({ path: `ws/${platformDir}/base.css`, text: files.get(`${platformDir}/base.css`) ?? '' });
  out.push({ path: 'ws/tokens.css', text: files.get('tokens.css') ?? '' });
  // 부품은 테마를 import 하지 않으므로 따로 넣는다.
  if (skin) out.push({ path: `ws/themes/${skin}.css`, text: files.get(`themes/${skin}.css`)! });
  return out;
}
