import type { KitGroup } from '../types';
import { Demo as RollMatchDemo } from './RollMatch';
import { Demo as DropCutDemo } from './DropCut';
import { Demo as DampWallDemo } from './DampWall';
import { Demo as SwitchWrapDemo } from './SwitchWrap';
import { Demo as PasteSoakDemo } from './PasteSoak';
import { Demo as OldFloorDemo } from './OldFloor';
import { Demo as FloorDryDemo } from './FloorDry';
import { Demo as GlueAirDemo } from './GlueAir';

// 도배·장판: WSDS 1.82.0 명세 예제.
export default {
  platform: 'mobile',
  group: '도배·장판',
  order: 156,
  items: [
    {
      id: "roll-match",
      name: "벽지 롤 번호 맞추기",
      english: "Roll match",
      description: "다 붙인 다음에 벽의 색이 달라 다시 뜯는 일을 막는다.",
      behavior: ["롤마다 번호를 하나씩 보고 같은지 다른지 고른다.", "안 본 롤은 같다고 하지 않고 안 봄으로 보인다.", "다른 롤은 빼 두고, 쓸 롤이 모자라면 같은 번호로 더 받기 전까지 붙이기를 열지 않는다.", "더 받으면 이미 본 롤은 다시 묻지 않고 새로 온 롤의 번호만 본다.", "세 장을 붙이면 멈추고 떨어져서 색을 보게 한다.", "색이 다르면 더 붙이는 단추를 두지 않고 남은 롤과 사진을 산 곳에 보이게 한다.", "번호와 쓸 수는 앱이 넘긴다."],
      specs: [{ value: "번호가 다르면", label: "빼 두고 안 씀" }, { value: "세 장을 붙이면", label: "멈추고 색을 봄" }],
      a11y: ["본 롤의 수와 빼 둔 롤, 붙인 장의 수를 이어 읽는다."],
      prompt: "벽지 롤 번호 맞추기(Roll match): 벽지 롤, 롤의 번호, 안 본 롤, 빼 둔 롤, 모자란 수, 먼저 붙인 세 장, 벽의 색. 상태는 default, unseen, same, set-aside, short, hanging, looking, stopped, going-on, offline. 뜯기 전에 롤의 번호를 본다.",
      source: 'mobile/RollMatch.tsx',
      Demo: RollMatchDemo,
    },
    {
      id: "drop-cut",
      name: "무늬 맞춰 자르기",
      english: "Drop cut",
      description: "짧게 잘라 여러 장을 버리는 일을 막는다.",
      behavior: ["왼쪽, 가운데, 오른쪽의 높이를 잰다.", "안 잰 데는 0이 아니라 안 잼으로 보이고, 다 잴 때까지 자를 길이를 보이지 않는다.", "가장 높은 데에 여유를 더하고 무늬 간격에 맞춰 늘린 길이를 보인다.", "무늬 간격이 0이면 민무늬로 보고 늘리지 않는다.", "한 장만 먼저 잘라 벽에 대 보게 한다.", "짧으면 더 자르지 않고 높이를 처음부터 다시 잰다.", "여유와 무늬 간격은 앱이 벽지의 설명서로 넘긴다."],
      specs: [{ value: "안 잰 데가 있으면", label: "길이를 보이지 않음" }, { value: "대 보고 짧으면", label: "더 자르지 않음" }],
      a11y: ["잰 데의 수와 가장 높은 높이, 자를 길이를 이어 읽는다."],
      prompt: "무늬 맞춰 자르기(Drop cut): 벽, 잰 데 셋, 가장 높은 데, 위아래 여유, 무늬 간격, 자를 길이, 먼저 자른 한 장. 상태는 default, unmeasured, measured, first-cut, fits, short, offline. 한 장을 먼저 대 본다.",
      source: 'mobile/DropCut.tsx',
      Demo: DropCutDemo,
    },
    {
      id: "damp-wall",
      name: "젖은 벽 보기",
      english: "Damp wall",
      description: "젖은 벽을 덮어 곰팡이가 번지는 일을 막는다.",
      behavior: ["벽이 말랐는지, 젖었는지, 곰팡이가 피었는지부터 묻는다.", "젖었으면 도배를 열지 않고 물이 새는 데를 먼저 고치게 한다.", "곰팡이가 정한 넓이보다 넓으면 혼자 닦지 않고 업체를 부르게 한다.", "좁으면 마스크, 창문, 세제를 섞지 않는 것을 보고 나서 닦는다.", "정한 시간만큼 말린 다음 벽을 다시 보게 한다.", "눈이나 목이 따갑다는 단추는 닦기와 말리기 내내 둔다.", "덧발라 가리는 길은 두지 않는다.", "지난 시간은 앱이 시계로 세어 넘기고, 더하고 빼는 단추는 고칠 때만 쓴다.", "넓이와 시간의 금은 앱이 넘긴다."],
      specs: [{ value: "벽이 젖었으면", label: "물 새는 데부터 고침" }, { value: "정한 넓이를 넘으면", label: "업체를 부름" }],
      a11y: ["벽의 상태와 말린 시간, 정한 시간을 이어 읽는다."],
      prompt: "젖은 벽 보기(Damp wall): 벽, 젖은 자리, 곰팡이, 물이 새는 데, 마스크, 연 창문, 말린 시간, 정한 시간. 상태는 default, asking, leaking, mold-size, mold-wide, washing, drying, dry, stinging, offline. 물이 새는 데를 먼저 고친다.",
      source: 'mobile/DampWall.tsx',
      Demo: DampWallDemo,
    },
    {
      id: "switch-wrap",
      name: "스위치 둘레 바르기",
      english: "Switch wrap",
      description: "젖은 풀과 칼로 전기에 다치는 일을 막는다.",
      behavior: ["차단기를 내리기 전에 불이 켜지는지 먼저 묻고, 안 켜지면 등부터 고치게 한다.", "등을 켠 채로 차단기를 내리게 하고 불이 켜지는지 다시 묻는다.", "켜지면 덮개 풀기를 숨기고 다른 차단기를 찾게 한다.", "안 켜질 때만 덮개를 풀고 가위표로 칼집을 내게 한다.", "풀이 마르고 덮개를 덮은 다음에 차단기를 올린다.", "전선이 벗겨졌거나 풀이 들어갔다는 단추는 덮개를 푼 뒤로 늘 두고, 누르면 만지지 않고 전기 기사를 부르게 한다.", "그때는 차단기를 올리는 단추를 두지 않는다.", "할 일은 앱이 넘긴다."],
      specs: [{ value: "눌러서 불이 켜지면", label: "덮개를 풀지 않음" }, { value: "풀이 들어갔으면", label: "올리지 않고 기사를 부름" }],
      a11y: ["차단기가 내려갔는지와 불이 켜지는지, 지금 할 일을 이어 읽는다."],
      prompt: "스위치 둘레 바르기(Switch wrap): 차단기, 스위치, 덮개, 켜지는 등, 벽지의 가위표 칼집, 드러난 전선, 마른 풀. 상태는 default, light-check, light-broken, breaker-on, testing, still-live, cover-off, cut, drying, power-back, stopped, offline. 불이 안 켜지는 것을 눈으로 본다.",
      source: 'mobile/SwitchWrap.tsx',
      Demo: SwitchWrapDemo,
    },
    {
      id: "paste-soak",
      name: "풀 불리기",
      english: "Paste soak",
      description: "덜 불거나 말라 벽지가 들뜨는 일을 막는다.",
      behavior: ["풀을 바른 차례대로 장마다 지난 시간을 보인다.", "정한 시간이 안 된 장은 붙이는 단추를 열지 않는다.", "때가 된 장 가운데 먼저 바른 것을 앞에 둔다.", "너무 오래 둔 장은 바로 붙이지 않고 풀이 촉촉한지 묻는다.", "말랐으면 다시 바르고 그 장의 시간을 처음부터 센다.", "지난 시간은 앱이 시계로 세어 넘기고, 더하고 빼는 단추는 고칠 때만 쓴다.", "서두르라는 말이나 빠르기를 견주는 숫자는 두지 않는다.", "시간은 앱이 벽지의 설명서로 넘긴다."],
      specs: [{ value: "정한 시간이 안 되면", label: "기다림" }, { value: "너무 오래 두었으면", label: "풀부터 봄" }],
      a11y: ["장마다 지난 시간과 붙일 장의 번호를 이어 읽는다."],
      prompt: "풀 불리기(Paste soak): 접어 둔 벽지 세 장, 장마다 지난 시간, 정한 시간, 너무 지난 금, 붙인 장, 다시 바르는 풀. 상태는 default, soaking, ready, too-long, checking, repaste, hung, all-hung, offline. 장마다 같은 시간만큼 불린다.",
      source: 'mobile/PasteSoak.tsx',
      Demo: PasteSoakDemo,
    },
    {
      id: "old-floor",
      name: "헌 바닥 뜯기",
      english: "Old floor",
      description: "헌 바닥을 뜯다 석면 가루를 마시는 일을 막는다.",
      behavior: ["언제 깐 바닥인지부터 묻는다.", "석면을 못 쓰게 된 해보다 앞이거나 모르면 뜯기를 숨기고 검사를 맡기게 한다.", "석면이 있으면 갈거나 긁지 않고 철거 업체에 맡기거나 위에 덮게 한다.", "아직 안 뜯었을 때는 이미 뜯었다는 단추를 늘 두고, 누르면 쓸거나 청소기를 돌리지 않고 모두 나가 문을 닫게 한다.", "이미 뜯은 것은 석면이 없다고 나올 때까지 기억하고, 들어가지 않게 한다. 석면이 있으면 문을 닫아 둔 채 철거 업체에 맡긴다.", "뜯는 동안 밑에서 헌 타일이 나왔다는 단추를 둔다.", "눈으로 보고 석면인지 정하지 않는다.", "해와 전화할 곳은 앱이 넘긴다."],
      specs: [{ value: "오래됐거나 모르면", label: "검사부터 맡김" }, { value: "밑에 타일이 나오면", label: "멈추고 검사" }],
      a11y: ["바닥을 깐 때와 뜯어도 되는지를 이어 읽는다."],
      prompt: "헌 바닥 뜯기(Old floor): 헌 장판, 깐 때, 밑에 나온 타일, 검사, 덮은 새 바닥, 닫은 문, 말아 둔 장판. 상태는 default, asking, holding, testing-clear, asbestos, torn, torn-testing, torn-asbestos, lifting, lifted, offline. 모르면 오래된 것으로 본다.",
      source: 'mobile/OldFloor.tsx',
      Demo: OldFloorDemo,
    },
    {
      id: "floor-dry",
      name: "바닥 말리고 깔기",
      english: "Floor dry",
      description: "장판이 들뜨거나 밑에 곰팡이가 피는 일을 막는다.",
      behavior: ["바닥의 물기를 먼저 잰다.", "안 쟀으면 말랐다고 하지 않는다.", "정한 값을 넘으면 깔기를 열지 않고 말린 다음 다시 재게 한다.", "말랐으면 난방을 끄고 정한 시간을 센 다음에 깐다.", "깐 뒤에는 난방을 켜지 않는 시간을 세고, 난방을 켰다는 단추를 둔다.", "누르면 바로 끄고 들뜬 데를 보게 한다.", "집 사람에게 언제부터 켤 수 있는지 적어 드린다.", "지난 시간은 앱이 시계로 세어 넘기고, 더하고 빼는 단추는 고칠 때만 쓴다.", "물기와 시간의 금은 앱이 바닥재의 설명서로 넘긴다."],
      specs: [{ value: "정한 물기를 넘으면", label: "더 말림" }, { value: "깐 지 얼마 안 됐으면", label: "난방을 켜지 않음" }],
      a11y: ["바닥의 물기와 정한 값, 난방을 끈 시간을 이어 읽는다."],
      prompt: "바닥 말리고 깔기(Floor dry): 바닥, 수분계, 물기, 정한 물기, 보일러, 끈 시간, 깐 장판, 켜지 않는 시간. 상태는 default, unmeasured, wet, dry-enough, cooling, ready, laid, heated, done, offline. 수분계로 재고 적는다.",
      source: 'mobile/FloorDry.tsx',
      Demo: FloorDryDemo,
    },
    {
      id: "glue-air",
      name: "본드 바르고 바람 통하기",
      english: "Glue air",
      description: "본드에서 나온 김에 불이 붙거나 어지러워 쓰러지는 일을 막는다.",
      behavior: ["통에 불 그림이 있는지부터 묻는다.", "있거나 모르면 가스레인지와 보일러, 플러그, 창문을 모두 보고 나서야 통을 연다.", "없으면 창문만 본다.", "바르는 동안과 바람을 통하는 동안 어지럽다는 단추와 불을 켰다는 단추를 늘 둔다.", "어지러우면 모두 나가고, 불이 켜졌으면 스위치를 만지지 않고 나가 전화하게 한다.", "정한 시간만큼 바람이 통하기 전에는 보일러와 전기를 켜게 하지 않는다.", "지난 시간은 앱이 시계로 세어 넘기고, 더하고 빼는 단추는 고칠 때만 쓴다.", "시간의 금과 볼 것은 앱이 본드의 설명서로 넘긴다."],
      specs: [{ value: "불 그림이 있으면", label: "불씨와 전기를 모두 끔" }, { value: "어지러우면", label: "모두 밖으로 나감" }],
      a11y: ["통에 불 그림이 있는지와 남은 볼 것, 바람 통한 시간을 이어 읽는다."],
      prompt: "본드 바르고 바람 통하기(Glue air): 본드 통, 불 그림, 가스 불, 보일러, 플러그, 연 창, 바람 통한 시간, 나온 사람. 상태는 default, asking, water-based, closing, ready, spreading, airing, clear, smell, flame, offline. 통의 그림을 먼저 본다.",
      source: 'mobile/GlueAir.tsx',
      Demo: GlueAirDemo,
    },
  ],
} satisfies KitGroup;
