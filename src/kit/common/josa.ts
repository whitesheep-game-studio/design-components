/** 앞말 받침에 맞는 조사를 붙인다. 닫는 따옴표·괄호는 건너뛰고 본다. josa('열쇠', '을/를') → '열쇠를'. 숫자와 로마자는 한국어로 읽은 끝소리를 따른다. */
export function josa(word: string, pair: '을/를' | '이/가' | '은/는' | '과/와' | '으로/로' | '이에요/예요' | '이라고/라고'): string {
  const [closed, open] = pair.split('/');
  const last = word.replace(/[\s"'”’」』)\]]+$/, '').slice(-1);
  const code = last.charCodeAt(0);
  let tail = 0; // 0 받침 없음, 8 ㄹ, 그 밖은 받침 있음
  if (code >= 0xac00 && code <= 0xd7a3) tail = (code - 0xac00) % 28;
  else if (/\d/.test(last)) tail = [21, 8, 0, 16, 0, 0, 1, 8, 8, 0][Number(last)];
  else if (/[lr]/i.test(last)) tail = 8;
  else if (/[mn]/i.test(last)) tail = 16;
  return word + (tail === 0 || (pair === '으로/로' && tail === 8) ? open : closed);
}
