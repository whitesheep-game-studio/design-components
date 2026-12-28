import type { KitGroup } from '../types';
import { Demo as IdPhotoFitDemo } from './IdPhotoFit';
import { Demo as ShotListDemo } from './ShotList';
import { Demo as GroupRowsDemo } from './GroupRows';
import { Demo as CardCopyDemo } from './CardCopy';
import { Demo as ProofPickDemo } from './ProofPick';
import { Demo as RetouchNoteDemo } from './RetouchNote';
import { Demo as PhotoConsentDemo } from './PhotoConsent';
import { Demo as BabyShootDemo } from './BabyShoot';

// 사진관: WSDS 1.48.0 명세 예제.
export default {
  platform: 'mobile',
  group: '사진관',
  order: 122,
  items: [
    {
      id: "id-photo-fit",
      name: "증명사진 규격 맞추기",
      english: "ID photo fit",
      description: "접수하는 곳에서 돌려받지 않는다.",
      behavior: ["쓸 곳을 먼저 고르게 하고 규격은 그 뒤에 보인다.", "머리 길이는 정수리부터 턱까지라고 쓰고 맞는 띠를 사진 위에 그린다.", "맞지 않으면 크게 할지 작게 할지를 쓴다.", "안경 빛과 입, 배경은 사람이 눈으로 보고 고른다.", "저절로 통과라고 하지 않고 받는 곳이 보고 정한다고 쓴다.", "여권처럼 고치면 안 되는 사진은 얼굴과 배경을 고치지 않는다고 쓰고 다시 찍자고 한다.", "찍은 날이 오래됐으면 언제까지 쓸 수 있었는지 쓴다.", "얼굴 생김새를 평가하지 않는다.", "규격은 받는 곳마다 다르고 바뀌므로 앱이 넘긴다."],
      specs: [{ value: "머리 길이", label: "정수리부터 턱까지" }, { value: "맞는지는", label: "받는 곳이 정함" }],
      a11y: ["쓸 곳과 머리 길이, 맞는 범위를 읽고 맞는지 큰지 작은지를 바로 읽는다."],
      prompt: "증명사진 규격 맞추기(ID photo fit): 쓸 곳 고르기, 사진 틀과 얼굴, 머리 길이 띠, 머리 길이 맞추기, 눈으로 볼 것, 찍은 날과 쓸 수 있는 날, 다시 찍기, 저장. 상태는 default, fits, small, large, glare, old, saved, failed, offline. 얼마나 크게 할지 쓴다.",
      source: 'mobile/IdPhotoFit.tsx',
      Demo: IdPhotoFitDemo,
    },
    {
      id: "shot-list",
      name: "꼭 찍을 사진",
      english: "Shot list",
      description: "다시 모일 수 없는 사람들의 사진을 빠뜨리지 않는다.",
      behavior: ["지금 찍을 것 하나를 크게 보이고 누가 서야 하는지 이름으로 쓴다.", "자리를 비운 사람을 고르면 그 사람이 있는 사진을 뒤로 미루고 다른 것을 먼저 찍는다.", "뺀 것이 아니라 기다린다고 쓴다.", "나중에를 눌러도 목록에서 사라지지 않는다.", "끝내려고 할 때 남은 것이 있으면 이름과 함께 보이고 그래도 끝낼지 여쭙는다.", "찍은 것은 되돌릴 수 있다.", "누가 늦었다고 쓰지 않는다.", "가족의 사이를 짐작해 이름 붙이지 않고 손님이 적은 대로 쓴다."],
      specs: [{ value: "자리를 비우면", label: "뒤로 미룸" }, { value: "끝내기 전", label: "남은 것 보기" }],
      a11y: ["지금 찍을 사진과 서야 할 사람을 읽고 남은 수를 이어 읽는다."],
      prompt: "꼭 찍을 사진(Shot list): 지금 찍을 사진과 사람, 다음 사진, 찍음, 나중에, 자리를 비운 사람, 남은 사진, 끝내기 전 확인. 상태는 default, some, away, left, done, failed, offline. 남은 사진을 끝나기 전에 보인다.",
      source: 'mobile/ShotList.tsx',
      Demo: ShotListDemo,
    },
    {
      id: "group-rows",
      name: "단체 자리 잡기",
      english: "Group rows",
      description: "뒤에 선 사람이 가려지지 않는다.",
      behavior: ["앞줄은 앉고 뒷줄은 선다고 그림과 글로 쓴다.", "두 사람을 차례로 누르면 자리를 바꾼다.", "앞사람에게 얼굴이 가리면 이름과 함께 알리고 누구와 바꾸면 되는지 하나 권한다.", "키를 숫자로 보이지 않는다.", "바퀴 의자를 쓰는 분은 앞줄에 자리를 비워 두고 의자에서 옮겨 앉으라고 하지 않는다.", "몇 장 찍을지는 사람 수로 정하고 어두우면 더 찍는다.", "스무 명이 넘으면 셈이 맞지 않는다고 쓴다.", "자리로 가까운 사이를 짐작하지 않는다.", "앉을 수 있는지는 여쭙고 앱이 넘긴다."],
      specs: [{ value: "자리 바꾸기", label: "두 사람 누르기" }, { value: "찍을 수", label: "사람 수로 정함" }],
      a11y: ["사람마다 이름과 줄, 왼쪽에서 몇 번째인지, 얼굴이 가리는지를 읽는다."],
      prompt: "단체 자리 잡기(Group rows): 줄마다 선 사람 그림, 앉은 줄과 선 줄, 두 사람 바꾸기, 가려진 얼굴, 바퀴 의자 자리, 몇 장 찍을지, 저장. 상태는 default, picked, hidden, wheelchair, dim, saved, failed, offline. 누구와 바꾸면 되는지 쓴다.",
      source: 'mobile/GroupRows.tsx',
      Demo: GroupRowsDemo,
    },
    {
      id: "card-copy",
      name: "찍은 사진 옮기기",
      english: "Card copy",
      description: "옮기지 않은 카드를 비우지 않는다.",
      behavior: ["카드에 있는 장수와 옮긴 곳의 장수를 나란히 쓴다.", "두 곳 모두 장수가 같고 사람이 몇 장을 열어 본 뒤에만 비우기를 보인다.", "모자라면 몇 장이 모자란지와 카드를 비우지 말라는 말을 먼저 쓴다.", "다 옮겼다고 저절로 비우지 않는다.", "비우기 전에 어느 카드인지와 되돌릴 수 없다는 것을 쓴다.", "나중에 비우기를 같은 크기로 둔다.", "옮기다 끊기면 이어서 옮기고 옮긴 것은 그대로 둔다.", "몇 곳에 둘지는 가게가 정한다."],
      specs: [{ value: "비우는 때", label: "두 곳이 같은 뒤" }, { value: "모자라면", label: "몇 장인지 씀" }],
      a11y: ["카드 이름과 장수, 곳마다 옮긴 장수와 모자란 수를 읽는다.", "비워도 되는지를 이어 읽는다."],
      prompt: "찍은 사진 옮기기(Card copy): 카드와 찍은 장수, 옮긴 곳마다 장수, 옮기는 중, 모자란 장수, 몇 장 열어 보기, 비우기 전 확인, 비움. 상태는 default, copying, short, same, ready, asking, cleared, failed, offline. 두 곳의 장수를 본다.",
      source: 'mobile/CardCopy.tsx',
      Demo: CardCopyDemo,
    },
    {
      id: "proof-pick",
      name: "손님 사진 고르기",
      english: "Proof pick",
      description: "고르고 나서 값에 놀라지 않는다.",
      behavior: ["처음 값에 몇 장이 들어 있는지 먼저 쓰고 원본 파일이 따로 값이 드는지도 고르기 전에 쓴다.", "정한 수를 넘기면 막지 않고 한 장에 얼마씩 모두 얼마가 되는지 바로 쓴다.", "눈을 감은 사진은 가게가 살펴 표시하고 숨기지 않는다.", "집에서 고를게요를 같은 크기로 두고 언제까지인지 쓴다.", "안 고른 사진을 지운다고 재촉하지 않는다.", "어느 사진이 잘 나왔다고 권하지 않는다.", "액자를 사야 파일을 준다고 하지 않는다.", "값은 가게가 넘긴다."],
      specs: [{ value: "정한 수를 넘기면", label: "값을 바로 씀" }, { value: "원본 파일", label: "고르기 전에 씀" }],
      a11y: ["사진마다 번호와 누가 나왔는지, 골랐는지, 눈을 감았는지를 읽는다.", "고른 수와 더할 값을 이어 읽는다."],
      prompt: "손님 사진 고르기(Proof pick): 사진 목록, 고른 수와 정한 수, 더 고른 값, 눈 감은 사진 표시, 원본 파일 값, 집에서 고르기, 이대로 하기. 상태는 default, some, full, extra, blink, later, sent, failed, offline. 더 고르면 얼마인지 바로 쓴다.",
      source: 'mobile/ProofPick.tsx',
      Demo: ProofPickDemo,
    },
    {
      id: "retouch-note",
      name: "고칠 곳 적기",
      english: "Retouch note",
      description: "묻지 않고 얼굴을 바꾸지 않는다.",
      behavior: ["고칠 곳을 가게가 먼저 권하지 않고 손님이 고른다.", "그대로 두기를 지우기와 같은 크기로 두고 목록에도 적는다.", "적지 않은 곳은 고치지 않는다고 쓴다.", "여권 사진은 얼굴을 고치지 않는다고 쓰고 고르는 칸을 보이지 않는다.", "고친 뒤에는 고치기 전과 함께 보이고 다시 부탁할 수 있는 횟수를 쓴다.", "못생겼다거나 결점이라고 쓰지 않는다.", "점과 흉터를 지울 것으로 미리 표시하지 않는다.", "횟수와 값은 가게가 넘긴다."],
      specs: [{ value: "적지 않은 곳", label: "그대로 둠" }, { value: "여권 사진", label: "고치지 않음" }],
      a11y: ["곳 이름과 어떻게 할지를 읽고 적지 않은 곳은 그대로 둔다고 읽는다."],
      prompt: "고칠 곳 적기(Retouch note): 사진 그림과 곳 표시, 곳 고르기, 지우기와 옅게 하기와 그대로 두기, 적은 것 목록, 고친 뒤 보기, 다시 부탁하기, 고칠 수 없는 사진. 상태는 default, picked, keep, not-allowed, second, agreed, sent, failed, offline. 그대로 둘 곳도 적는다.",
      source: 'mobile/RetouchNote.tsx',
      Demo: RetouchNoteDemo,
    },
    {
      id: "photo-consent",
      name: "사진 써도 되는지",
      english: "Photo consent",
      description: "모르는 사이에 얼굴이 걸리지 않는다.",
      behavior: ["아무것도 미리 켜 두지 않는다.", "쓰는 곳을 하나씩 따로 여쭙고 한 번에 모두 괜찮다고 하는 단추를 두지 않는다.", "사진에 나온 사람이 모두 괜찮다고 한 곳에만 쓴다.", "아이는 보호자가 정하고 아이에게도 물었는지 적는다.", "안 된다고 해도 값과 사진이 같다고 쓴다.", "왜 안 되는지 묻지 않는다.", "그만 써 달라고 하면 바로 내리고 언제까지 다 내리는지 쓴다.", "얼굴만 흐리게 해서 계속 쓰지 않는다.", "쓰는 곳과 기간은 가게가 넘긴다."],
      specs: [{ value: "미리 켜 둔 것", label: "없음" }, { value: "쓰는 곳", label: "모두 괜찮다고 한 곳" }],
      a11y: ["사람 이름과 쓰는 곳, 괜찮은지를 읽는다.", "모두 괜찮다고 한 곳을 이어 읽는다."],
      prompt: "사진 써도 되는지(Photo consent): 사진에 나온 사람, 쓰는 곳마다 여쭙기, 아이와 보호자, 언제까지, 모두 괜찮다고 한 곳, 그만 쓰기, 내린 날. 상태는 default, some, nobody, child, differ, saved, stopped, failed, offline. 쓰는 곳마다 따로 여쭙는다.",
      source: 'mobile/PhotoConsent.tsx',
      Demo: PhotoConsentDemo,
    },
    {
      id: "baby-shoot",
      name: "아기 촬영 돌보기",
      english: "Baby shoot",
      description: "사진 때문에 아기가 다치지 않는다.",
      behavior: ["붙잡는 사람을 정하기 전에는 시작하지 않는다.", "붙잡는 사람은 찍는 사람과 다른 사람이다.", "찍는 동안 누가 붙잡는지를 가장 크게 쓰고 손을 떼지 말라고 쓴다.", "턱을 괴는 자세는 혼자 할 수 없으므로 붙잡은 사진 두 장을 합치는 것이라고 보호자께 먼저 알린다.", "울거나 추워하거나 배고파하면 바로 멈추고 보호자께 안겨 드린다.", "멈춘 뒤에 몇 장 남았다고 재촉하지 않는다.", "못 찍은 것은 다른 날에 찍을 수 있다고 쓴다.", "온도와 자세는 가게가 넘기고 보호자가 언제든 멈출 수 있다."],
      specs: [{ value: "시작하려면", label: "붙잡는 사람부터" }, { value: "턱 괴는 자세", label: "두 장을 합침" }],
      a11y: ["붙잡는 사람과 지금 자세를 읽는다.", "멈추면 멈췄다고 바로 읽는다."],
      prompt: "아기 촬영 돌보기(Baby shoot): 방 온도, 붙잡는 사람, 지금 자세, 두 장을 합치는 자세, 멈춤, 멈춘 까닭 고르기, 쉬는 중, 끝내기. 상태는 default, cold, ready, shooting, two-shots, stopped, resting, ended, failed, offline. 붙잡는 사람을 먼저 정한다.",
      source: 'mobile/BabyShoot.tsx',
      Demo: BabyShootDemo,
    },
  ],
} satisfies KitGroup;
