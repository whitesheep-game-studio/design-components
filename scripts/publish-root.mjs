import { cp, writeFile, rm } from 'node:fs/promises';
// The current Pages setting publishes main:/; only replace generated site paths.
const root = new URL('../',import.meta.url);
for(const path of ['assets','implementation','flutter-demo','flutter-gallery','godot-gallery']) await rm(new URL(path,root),{recursive:true,force:true});
for(const path of ['assets','implementation','flutter-demo','flutter-gallery','godot-gallery','index.html','THIRD_PARTY_NOTICES.txt']) await cp(new URL(`dist/${path}`,root),new URL(path,root),{recursive:true});
await writeFile(new URL('.nojekyll',root),'');
console.log('Updated generated Pages files at repository root (main:/).');
