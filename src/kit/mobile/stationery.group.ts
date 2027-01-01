import type { KitGroup } from '../types';
import { Demo as ClassListDemo } from './ClassList';
import { Demo as CopyScaleDemo } from './CopyScale';
import { Demo as CopyAskDemo } from './CopyAsk';
import { Demo as RefillMatchDemo } from './RefillMatch';
import { Demo as LaminateSheetDemo } from './LaminateSheet';
import { Demo as ToyAgeDemo } from './ToyAge';
import { Demo as BindPageDemo } from './BindPage';
import { Demo as StampTextDemo } from './StampText';

// 문구점: WSDS 1.69.0 명세 예제.
export default {
  platform: 'mobile',
  group: '문구점',
  order: 143,
  items: [
    {
      id: "class-list",
      name: "반 준비물 챙기기",
      english: "Class list",
      description: "빠뜨리거나 선생님이 안 된다고 한 물건을 사 가지 않게 한다.",
      behavior: ["먼저 반을 고르면 그 반의 안내문을 그대로 편다.", "안내문이 없으면 다른 반 것으로 짐작하지 않고 손님 휴대전화의 안내문을 함께 본다.", "지난해 안내문이면 담기 전에 알린다.", "준비물마다 담았는지 없는지를 누르고 남은 수를 가장 크게 쓴다.", "없는 것은 안내문에 바꿔도 된다고 적혀 있을 때만 대신할 것을 보인다.", "안내문이 정한 물건이면 바꾸지 않고 못 산 것으로 남긴다.", "끝나면 못 산 것만 따로 적어 준다.", "아이 이름은 묻지 않는다.", "안내문은 앱이 넘긴다."],
      specs: [{ value: "안내문이 없으면", label: "짐작하지 않고 손님 것을 봄" }, { value: "바꾸면 안 되는 물건이 없으면", label: "못 산 것으로 적음" }],
      a11y: ["반과 남은 수, 준비물마다 담았는지를 이어 읽는다."],
      prompt: "반 준비물 챙기기(Class list): 안내문 그림, 학교와 반, 준비물, 몇 개, 담음, 없음, 대신할 것, 바꾸면 안 되는 것, 남은 것, 지난해 안내문. 상태는 default, choosing-class, no-notice, last-year, packing, out-of-stock, swap-allowed, swap-not-allowed, all-packed, some-left, offline. 못 산 것을 따로 적어 준다.",
      source: 'mobile/ClassList.tsx',
      Demo: ClassListDemo,
    },
    {
      id: "copy-scale",
      name: "확대·축소 맞추기",
      english: "Copy scale",
      description: "비율을 잘못 넣어 여러 장을 버리는 일을 막는다.",
      behavior: ["원본과 뽑을 종이를 고르면 두 종이를 같은 자로 나란히 그린다.", "가로와 세로 가운데 작은 쪽으로 맞추고 소수는 버린다.", "퍼센트를 가장 크게 쓰고 늘리는지 줄이는지를 글로 함께 쓴다.", "기계가 넣을 수 있는 퍼센트를 넘으면 두 번에 나눠야 한다고 쓴다.", "늘 한 장을 먼저 뽑고 끝의 글자가 잘렸는지 본다.", "잘렸으면 앱이 넘긴 만큼 줄여 다시 한 장을 뽑는다.", "잘렸는지 보기 전에는 여러 장 단추를 열지 않는다.", "많이 늘리면 흐려진다고 먼저 말한다."],
      specs: [{ value: "잘렸으면", label: "조금 줄여 다시 한 장" }, { value: "기계 범위를 넘으면", label: "두 번에 나눔" }],
      a11y: ["원본과 뽑을 크기, 퍼센트와 지금 할 일을 이어 읽는다."],
      prompt: "확대·축소 맞추기(Copy scale): 원본 크기, 뽑을 크기, 퍼센트, 두 종이 그림, 남는 곳, 한 장 먼저, 잘림, 줄이기, 뽑을 장수. 상태는 default, choosing, same-size, bigger, smaller, sample-first, checking, cut-off, reduced, printing-all, offline. 한 장을 먼저 뽑는다.",
      source: 'mobile/CopyScale.tsx',
      Demo: CopyScaleDemo,
    },
    {
      id: "copy-ask",
      name: "복사해도 되는지 보기",
      english: "Copy ask",
      description: "책을 통째로 복사하거나 신분증을 두고 가는 일을 막는다.",
      behavior: ["먼저 내가 쓴 것, 책이나 문제집, 신분증 가운데 무엇인지 묻는다.", "내가 쓴 것은 바로 복사한다.", "책이나 문제집은 쪽수와 상관없이 복사해도 된다고 허락한 글이 있는지 본다.", "없으면 복사하지 않고 사거나 도서관에 묻는 길을 알린다.", "손님이 잘못했다는 말을 쓰지 않는다.", "신분증은 받을 곳이 뒷자리까지 달라고 했는지 묻고 아니면 가린다.", "가린 곳은 그림에서 칠해 보인다.", "복사가 끝나면 유리판을 열어 원본을 돌려주었는지 누르기 전에는 끝내지 않는다.", "잘못 나온 종이도 손님에게 준다.", "내용과 번호는 남기지 않는다."],
      specs: [{ value: "책에 허락한 글이 없으면", label: "복사하지 않고 다른 길을 알림" }, { value: "신분증이면", label: "가릴 곳부터 봄" }],
      a11y: ["무엇을 복사하는지와 지금 볼 것을 이어 읽는다."],
      prompt: "복사해도 되는지 보기(Copy ask): 복사기 그림, 무엇인지, 내 문서, 책, 허락, 신분증, 뒷자리 가리기, 복사, 유리판, 원본 돌려주기. 상태는 default, asking, own-paper, book, not-copied, id-card, covering, copying, glass-check, returned, offline. 원본을 돌려준 다음 끝낸다.",
      source: 'mobile/CopyAsk.tsx',
      Demo: CopyAskDemo,
    },
    {
      id: "refill-match",
      name: "볼펜 심 맞추기",
      english: "Refill match",
      description: "이름만 보고 산 심이 안 들어가는 일을 막는다.",
      behavior: ["헌 심을 자 옆에 눕혀 그리고 끝에서 끝까지의 길이와 가장 굵은 곳을 잰다.", "헌 심이 없으면 펜만 보고 짐작하지 않고 펜을 가져와 끼워 보게 한다.", "길이와 굵기가 모두 비슷한 심만 보인다.", "이름이 같아도 회사마다 다를 수 있다고 쓰고 이름으로 고르지 않는다.", "찾은 심은 끼우기, 눌러서 나오기, 종이에 써 보기를 하나씩 누른다.", "하나라도 안 되면 맞지 않는다고 쓴다.", "심을 자르거나 스프링을 늘려 맞추지 않는다.", "비슷하다고 보는 차이와 심 목록은 앱이 넘긴다."],
      specs: [{ value: "이름이 같아도", label: "길이와 굵기를 잼" }, { value: "눌러도 안 나오면", label: "안 맞는다고 씀" }],
      a11y: ["잰 길이와 굵기, 찾은 심과 해 본 것을 이어 읽는다."],
      prompt: "볼펜 심 맞추기(Refill match): 심 그림, 자, 길이, 굵기, 맞는 심, 이름이 같은 다른 심, 끼워 보기, 눌러 보기, 써 보기, 안 맞음. 상태는 default, measuring, one-match, two-close, none, trying, does-not-click, writes, no-old-refill, given, offline. 펜에 끼워 써 본다.",
      source: 'mobile/RefillMatch.tsx',
      Demo: RefillMatchDemo,
    },
    {
      id: "laminate-sheet",
      name: "코팅하기",
      english: "Laminate sheet",
      description: "영수증이 까맣게 되거나 하나뿐인 원본을 망치는 일을 막는다.",
      behavior: ["먼저 어떤 종이인지 묻는다.", "영수증이나 번호표처럼 열로 찍은 종이는 열에 까맣게 되므로 넣지 않는다.", "증서와 오래된 사진처럼 하나뿐인 원본은 코팅하지 않고 복사본을 코팅하게 한다.", "원본을 꼭 하겠다고 해도 되돌릴 수 없다는 말을 먼저 하고 가게가 정한 대로 한다.", "종이 밖으로 남는 코팅지의 폭을 재고 모자라면 큰 코팅지로 바꾸게 한다.", "넣기 전에 막힌 쪽부터 넣는지, 한 장인지를 하나씩 누른다.", "걸리면 잡아당기지 않고 끄고 식힌 다음 설명서를 본다.", "남길 폭은 앱이 넘긴다."],
      specs: [{ value: "열로 찍은 종이면", label: "코팅하지 않음" }, { value: "하나뿐인 원본이면", label: "복사본으로 함" }],
      a11y: ["종이가 무엇인지와 남은 폭, 지금 할 일을 이어 읽는다."],
      prompt: "코팅하기(Laminate sheet): 코팅지 그림, 종이 종류, 열로 찍은 종이, 하나뿐인 원본, 복사본, 가장자리, 막힌 쪽, 한 장씩, 걸림, 되돌릴 수 없음. 상태는 default, asking-paper, thermal, only-original, use-copy, margin, margin-thin, feeding, jammed, done, offline. 원본 대신 복사본을 코팅한다.",
      source: 'mobile/LaminateSheet.tsx',
      Demo: LaminateSheetDemo,
    },
    {
      id: "toy-age",
      name: "장난감 나이 보기",
      english: "Toy age",
      description: "작은 부품이나 단추 전지를 삼킬 수 있는 장난감이 어린 동생에게 가지 않게 한다.",
      behavior: ["먼저 상자에 KC 표시와 나이가 적혀 있는지 본다.", "없으면 팔지 않고 따로 둔다.", "선물 받을 아이가 아니라 함께 노는 가장 어린 아이의 나이를 묻는다.", "적힌 나이와 견주어 나이 줄 위에 함께 그린다.", "적힌 나이보다 어리면 똑똑하니 괜찮다고 하지 않고 다른 장난감을 보인다.", "전지가 드는 장난감이면 전지 칸이 나사로 잠기는지 직접 열어 본다.", "헐겁거나 손으로 열리면 팔지 않는다.", "전지나 작은 부품을 삼켰다고 하면 다른 물음을 멈추고 119에 걸게 한다.", "토하게 하지 않고 아픈지 기다리지 않는다고 함께 쓴다.", "적힌 나이는 앱이 넘긴다."],
      specs: [{ value: "어린 동생이 있으면", label: "동생 나이로 봄" }, { value: "전지를 삼켰다고 하면", label: "119가 먼저" }],
      a11y: ["적힌 나이와 가장 어린 아이의 나이, 볼 것이 남았는지를 이어 읽는다."],
      prompt: "장난감 나이 보기(Toy age): 장난감 상자, 적힌 나이, 가장 어린 아이, 작은 부품, KC 표시, 전지 칸, 나사, 다른 장난감, 삼켰을 때, 119. 상태는 default, checking-mark, no-mark, youngest-age, old-enough, too-young, battery-door, door-loose, others, swallowed, sold, offline. 가장 어린 아이를 묻는다.",
      source: 'mobile/ToyAge.tsx',
      Demo: ToyAgeDemo,
    },
    {
      id: "bind-page",
      name: "제본 링 고르기",
      english: "Bind page",
      description: "링이 작아 안 넘어가거나 거꾸로 뚫는 일을 막는다.",
      behavior: ["장수를 넣으면 들어가는 링 가운데 가장 작은 것을 고르고 책 두께와 링을 같은 자로 그린다.", "가장 큰 링도 모자라면 두 권으로 나누게 한다.", "뚫기 전에 첫 장이 위인지, 쪽 번호가 이어지는지, 묶는 쪽이 맞는지를 하나씩 누른다.", "구멍은 되돌릴 수 없으므로 다 누르기 전에는 뚫는 단추를 열지 않는다.", "한 번에 뚫을 장수를 넘으면 몇 번에 나눌지 쓰고 뚫은 묶음을 센다.", "끼운 다음 처음부터 끝까지 넘겨 본다.", "잘못 뚫었으면 숨기지 않고 손님에게 말하고 다시 뽑을지 묻는다.", "링마다 들어가는 장수와 한 번에 뚫을 장수는 앱이 넘긴다."],
      specs: [{ value: "가장 큰 링도 모자라면", label: "두 권으로 나눔" }, { value: "차례를 안 봤으면", label: "뚫는 단추를 닫아 둠" }],
      a11y: ["장수와 고른 링, 뚫은 묶음을 이어 읽는다."],
      prompt: "제본 링 고르기(Bind page): 장수, 링 크기, 링 그림, 두 권으로 나누기, 차례, 위아래, 한 번에 뚫을 장수, 뚫은 묶음, 넘겨 보기, 잘못 뚫음. 상태는 default, counting, ring-chosen, too-many, checking-order, punching, punched, turning, wrong-order, done, offline. 뚫기 전에 차례를 본다.",
      source: 'mobile/BindPage.tsx',
      Demo: BindPageDemo,
    },
    {
      id: "stamp-text",
      name: "도장 글자 확인",
      english: "Stamp text",
      description: "틀린 글자로 새겨 버리거나 신고할 수 없는 도장을 만들지 않게 한다.",
      behavior: ["먼저 주민센터에 신고할 도장인지, 이름 도장인지, 가게에서 쓸 고무도장인지 묻는다.", "신고할 도장이면 크기가 앱이 넘긴 범위를 벗어나거나 고무로 만들 때 새기지 않는다.", "찍힌 모양을 크게 보이고 뒤집힌 새긴 모양은 작게 따로 보인다.", "직원이 읽어 주지 않고 손님이 글자를 하나씩 읽게 하며 읽은 글자에 표시한다.", "틀리면 글자를 고치고 처음부터 다시 읽는다.", "다 읽기 전에는 새기는 단추를 열지 않는다.", "새기라는 말이 안 넘어가면 읽은 것은 그대로 두고 다시 보낸다.", "새긴 다음 종이에 찍어 보인다.", "이름은 새긴 뒤에 남기지 않는다."],
      specs: [{ value: "글자가 하나라도 틀리면", label: "고치고 처음부터 읽음" }, { value: "신고할 도장이 고무면", label: "새기지 않음" }],
      a11y: ["쓸 곳과 글자, 읽은 글자와 지금 할 일을 이어 읽는다."],
      prompt: "도장 글자 확인(Stamp text): 도장 그림, 쓸 곳, 글자, 하나씩 읽기, 찍힌 모양, 새긴 모양, 크기, 재료, 새기기, 찍어 보기. 상태는 default, choosing-use, registered-seal, size-out, rubber-not-taken, reading, letter-wrong, preview, carving, failed, stamped, offline. 손님이 읽게 한다.",
      source: 'mobile/StampText.tsx',
      Demo: StampTextDemo,
    },
  ],
} satisfies KitGroup;
