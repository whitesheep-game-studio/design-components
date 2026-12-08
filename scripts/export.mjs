import { readFile, writeFile, mkdir, readdir, cp } from 'node:fs/promises';
import { zipSync, strToU8 } from 'fflate';
import { messages, guideText } from '../src/mobile/i18n.ts';
const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path,root),'utf8');
const write = async (path,content) => {const url=new URL(path,root);await mkdir(new URL('./',url),{recursive:true});await writeFile(url,content);};
const pkg=JSON.parse(await read('package.json'));
const icons=(await readdir(new URL('public/assets/icons',root))).filter(name=>name.endsWith('.svg'));
await mkdir(new URL('examples/flutter/assets',root),{recursive:true});
await cp(new URL('public/assets/icons',root),new URL('examples/flutter/assets/icons',root),{recursive:true});
await write('examples/flutter/assets/strings.json',JSON.stringify({messages,guideText},null,2));
const react={};
for(const file of ['MobileShell.tsx','mobile.css','services.ts','i18n.ts','clipboard.ts','tokens.json']) react[`src/mobile/${file}`]=await read(`src/mobile/${file}`);
for(const name of icons) react[`public/assets/icons/${name}`]=await read(`public/assets/icons/${name}`);
react['package.json']=JSON.stringify({name:'whitesheep-mobile-react',private:true,version:pkg.version,type:'module',scripts:{dev:'vite',build:'tsc --noEmit && vite build'},dependencies:Object.fromEntries(['react','react-dom','@fontsource/noto-sans-kr'].map(key=>[key,pkg.dependencies[key]])),devDependencies:Object.fromEntries(['vite','typescript','@types/react','@types/react-dom'].map(key=>[key,pkg.devDependencies[key]]))},null,2);
react['tsconfig.json']=await read('tsconfig.json');
react['index.html']='<!doctype html>\n<html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>WhiteSheep Mobile</title></head><body style="margin:0"><div id="root" style="width:390px;max-width:100%;margin:auto"></div><script type="module" src="/src/main.tsx"></script></body></html>\n';
react['src/main.tsx']="import React from 'react';\nimport { createRoot } from 'react-dom/client';\nimport { MobileShell } from './mobile/MobileShell';\ncreateRoot(document.getElementById('root')!).render(<React.StrictMode><MobileShell /></React.StrictMode>);\n";
react['README.md']='# WhiteSheep Mobile / React\n\nNode.js 24 이상 권장.\n\n```sh\nnpm install\nnpm run dev\n# 프로덕션 빌드\nnpm run build\n```\n\nsrc/mobile/MobileShell.tsx를 import합니다. appTitle·content·searchProvider·supportProvider로 확장합니다. screen/onNavigate를 함께 주입하면 외부 라우터에 연결할 수 있습니다.\n\n390×844, 상하단 24px은 시안 비교용입니다. 실제 모바일 웹은 env(safe-area-inset-*)와 동적 뷰포트 높이를 적용하세요.\n\n검색은 3개 샘플, 결제·광고는 모의 서비스입니다. 키보드·기기 뒤로가기·실서비스 연결은 앱 환경에서 확인하세요.\n';
const flutter={};
for (const path of ['pubspec.yaml','README.md','lib/main.dart','assets/strings.json']) flutter[path]=await read(`examples/flutter/${path}`);
for(const name of icons) flutter[`assets/icons/${name}`]=await read(`public/assets/icons/${name}`);
for(const [target,files] of Object.entries({react,flutter})) {
  files['THIRD_PARTY_NOTICES.txt']=await read('public/THIRD_PARTY_NOTICES.txt');
  const text=Object.entries(files).map(([path,body])=>`===== FILE: ${path} =====\n${body}\n`).join('\n');
  await write(`public/implementation/${target}.json`,JSON.stringify({version:pkg.version,files:Object.keys(files),text}));
  await write(`public/implementation/${target}-starter.zip`,zipSync(Object.fromEntries(Object.entries(files).map(([path,body])=>[path,strToU8(body)]))));
}
console.log('Exported React and Flutter source bundles with original local SVG assets.');
