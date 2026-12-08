import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { zipSync, strToU8 } from 'fflate';
const root = new URL('../', import.meta.url);
const read = path => readFile(new URL(path,root),'utf8');
const write = async (path,content) => {const url=new URL(path,root);await mkdir(new URL('./',url),{recursive:true});await writeFile(url,content);};
const pkg=JSON.parse(await read('package.json'));
const icons=(await readdir(new URL('public/assets/icons',root))).filter(name=>name.endsWith('.svg'));
const react={};
for(const file of ['MobileShell.tsx','mobile.css','services.ts','i18n.ts','clipboard.ts','tokens.json']) react[`src/mobile/${file}`]=strToU8(await read(`src/mobile/${file}`));
for(const name of icons) react[`public/assets/icons/${name}`]=strToU8(await read(`public/assets/icons/${name}`));
react['package.json']=strToU8(JSON.stringify({name:'whitesheep-mobile-react',private:true,version:pkg.version,type:'module',scripts:{dev:'vite',build:'tsc --noEmit && vite build'},dependencies:Object.fromEntries(['react','react-dom','@fontsource/noto-sans-kr'].map(key=>[key,pkg.dependencies[key]])),devDependencies:Object.fromEntries(['vite','typescript','@types/react','@types/react-dom'].map(key=>[key,pkg.devDependencies[key]]))},null,2));
react['tsconfig.json']=strToU8(await read('tsconfig.json'));
react['index.html']=strToU8('<!doctype html>\n<html lang="ko"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>WhiteSheep Mobile</title></head><body style="margin:0"><div id="root" style="width:390px;max-width:100%;margin:auto"></div><script type="module" src="/src/main.tsx"></script></body></html>\n');
react['src/main.tsx']=strToU8("import React from 'react';\nimport { createRoot } from 'react-dom/client';\nimport { MobileShell } from './mobile/MobileShell';\ncreateRoot(document.getElementById('root')!).render(<React.StrictMode><MobileShell /></React.StrictMode>);\n");
react['README.md']=strToU8('# WhiteSheep Mobile / React\n\nNode.js 24 이상 권장.\n\n```sh\nnpm install\nnpm run dev\nnpm run build\n```\n\nsrc/mobile/MobileShell.tsx를 import합니다. appTitle·content·searchProvider·supportProvider로 확장합니다. screen/onNavigate를 함께 주입하면 외부 라우터에 연결할 수 있습니다.\n390×844, 상하단 24px은 시안 비교용입니다. 실제 기기에서는 시스템 안전 영역을 사용하세요.\n검색·결제·광고는 모의 서비스입니다.\n');
const flutter={};
const excluded=new Set(['.dart_tool','.git','.gradle','.idea','build','node_modules','local.properties','key.properties','ephemeral','Pods','.symlinks','Generated.xcconfig','flutter_export_environment.sh','xcuserdata','.flutter-plugins-dependencies','.DS_Store']);
async function collect(path=''){
 for(const entry of await readdir(new URL(`examples/flutter/${path}`,root),{withFileTypes:true})){
  if(entry.isSymbolicLink()||excluded.has(entry.name)||/\.(jks|keystore)$/.test(entry.name))continue;
  const next=path+entry.name;
  if(entry.isDirectory())await collect(next+'/');else flutter[next]=await readFile(new URL('examples/flutter/'+next,root));
 }
}
await collect();
for(const [target,files] of Object.entries({react,flutter})){
 files['THIRD_PARTY_NOTICES.txt']=strToU8(await read('public/THIRD_PARTY_NOTICES.txt'));
 const binary=[];
 const text=Object.entries(files).map(([path,body])=>{
  if(/\.(ttf|otf|png|ico|jar|webp)$/.test(path)){binary.push(path);return `===== BINARY FILE: ${path} =====\nZIP에 포함되어 있습니다. 재사용 Flutter 위젯은 호스트 글꼴을 사용하므로 예제 폰트가 필요하지 않습니다.\n`;}
  return `===== FILE: ${path} =====\n${new TextDecoder().decode(body)}\n`;
 }).join('\n');
 await write(`public/implementation/${target}.json`,JSON.stringify({version:pkg.version,files:Object.keys(files),binaryFiles:binary,text}));
 const zipFiles=Object.fromEntries(Object.entries(files).map(([path,data])=>[path,path.endsWith('/gradlew')||path.endsWith('.sh')?[data,{os:3,attrs:0o100755<<16}]:data]));
 const archive=zipSync(zipFiles,{mtime:new Date('2026-01-01T00:00:00Z')});
 await write(`public/implementation/${target==='flutter'?'flutter-components':'react-starter'}.zip`,archive);
 // Preserve existing download links, serving the new complete Flutter package.
 if(target==='flutter')await write('public/implementation/flutter-starter.zip',archive);
}
console.log('Exported reproducible React/Flutter packages, original assets, tests and integration documentation.');
