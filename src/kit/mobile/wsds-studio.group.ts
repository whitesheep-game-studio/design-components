import type { KitGroup } from '../types';
import { Demo as TrackEditorDemo } from './TrackEditor';
import { Demo as WaveformTrimmerDemo } from './WaveformTrimmer';
import { Demo as MixerStripDemo } from './MixerStrip';
import { Demo as StepSequencerDemo } from './StepSequencer';
import { Demo as PianoRollDemo } from './PianoRoll';
import { Demo as SubtitleEditorDemo } from './SubtitleEditor';
import { Demo as ColorGradeDemo } from './ColorGrade';
import { Demo as ExportQueueDemo } from './ExportQueue';

// WSDS 1.13.0 명세 예제.
export default {
  platform: 'mobile',
  group: '음악·영상 제작',
  order: 48,
  items: [
    {
      id: "track-editor",
      name: "여러 줄 편집",
      english: "Track editor",
      description: "조각을 옮기고 자르며 전체 흐름을 맞춘다.",
      behavior: ["끌기로 하는 일은 모두 버튼과 숫자 칸으로도 된다.", "이르게·늦게 버튼은 한 번에 0.5초를 옮긴다. 키보드를 이으면 화살표로 0.1초씩 옮긴다.", "조각이 겹치면 덮어쓰지 않고 겹친 때를 알린다.", "자르기는 재생 머리 자리에서 한다.", "잠근 줄은 움직이지 않고 까닭을 쓴다."],
      specs: [{ value: "0.5초", label: "버튼 한 번" }, { value: "버튼도", label: "끌기 말고" }],
      a11y: ["줄은 목록, 조각은 버튼이고 \"목소리 1, 3초에서 12초까지\"로 읽는다.", "옮긴 뒤 새 때를 알린다.", "재생 중에는 때를 되풀이해 읽지 않는다."],
      prompt: "여러 줄 편집(Track editor): 시간 자, 재생 머리, 줄 이름과 끄기·혼자 듣기, 조각, 고른 조각의 때와 길이, 자르기·옮기기·지우기, 확대, 달라붙기, 되돌리기. 상태는 stopped, playing, selected, dragging, overlapping, locked, muted, empty, loading, offline-file. 끌기와 버튼을 함께 둔다.",
      source: 'mobile/TrackEditor.tsx',
      Demo: TrackEditorDemo,
    },
    {
      id: "waveform-trimmer",
      name: "소리 자르기",
      english: "Waveform trimmer",
      description: "쓸 부분의 처음과 끝을 눈과 귀로 맞춘다.",
      behavior: ["처음과 끝은 서로 넘어가지 않고 가장 짧은 길이에서 멈춘다.", "때는 0.1초까지 숫자로 고칠 수 있다.", "손잡이를 놓으면 그 둘레 1초를 들려줄지 고를 수 있다.", "자른 곳은 지우지 않고 흐리게 남긴다.", "원래 파일은 그대로 두고 새로 저장한다."],
      specs: [{ value: "남는 길이", label: "늘 보임" }, { value: "흐리게", label: "자른 곳" }],
      a11y: ["손잡이는 slider이고 \"처음, 2.4초\"로 읽는다.", "물결 그림은 읽지 않는다.", "듣기 버튼은 무엇을 듣는지 이름에 쓴다."],
      prompt: "소리 자르기(Waveform trimmer): 소리 물결, 처음·끝 손잡이, 때 숫자 칸, 고른 곳 듣기, 소리 없는 곳 찾기, 서서히 커지고 작아지기, 남는 길이, 되돌리기. 상태는 default, playing, dragging, too-short, silence-found, saved, loading, error. 남는 길이를 늘 쓴다.",
      source: 'mobile/WaveformTrimmer.tsx',
      Demo: WaveformTrimmerDemo,
    },
    {
      id: "mixer-strip",
      name: "소리 섞기",
      english: "Mixer strip",
      description: "어느 소리가 크고 작은지 보고 고르게 맞춘다.",
      behavior: ["값은 dB로 쓰고 0을 표시한다.", "넘치면 색과 함께 \"넘침\"이라고 쓰고 누를 때까지 남긴다.", "한 줄만 혼자 들으면 다른 줄이 왜 안 들리는지 쓴다.", "두 번 누르기와 \"처음 값\" 버튼이 같은 일을 한다.", "끄기는 크기 값을 바꾸지 않는다."],
      specs: [{ value: "0dB", label: "처음 값" }, { value: "글로", label: "넘침" }],
      a11y: ["막대는 slider이고 \"목소리 크기, 마이너스 6데시벨\"로 읽는다.", "끄기와 혼자 듣기는 눌린 상태를 읽는다.", "움직이는 소리 높이는 읽지 않고 넘침만 알린다."],
      prompt: "소리 섞기(Mixer strip): 줄 이름, 크기 막대와 값(dB), 왼쪽·오른쪽, 끄기, 혼자 듣기, 소리 높이 표시, 넘침 표시, 처음 값으로, 전체 크기. 상태는 default, muted, solo, silenced-by-solo, clipping, automated, disabled. 넘친 것을 글로 남긴다.",
      source: 'mobile/MixerStrip.tsx',
      Demo: MixerStripDemo,
    },
    {
      id: "step-sequencer",
      name: "장단 만들기",
      english: "Step sequencer",
      description: "어느 박에 어떤 소리가 나는지 보고 바로 바꾼다.",
      behavior: ["칸을 누르면 바로 켜지고 재생을 멈추지 않는다.", "네 칸마다 틈을 두어 박을 센다.", "지금 칸은 테두리로 보이고 깜빡이지 않는다.", "좁은 화면에서는 8칸씩 두 줄로 놓고 옆으로 밀지 않는다.", "줄 비우기는 되돌릴 수 있다."],
      specs: [{ value: "네 칸", label: "한 박" }, { value: "8칸 두 줄", label: "좁은 화면" }],
      a11y: ["격자이고 화살표로 움직인다.", "칸은 \"큰북, 5번째 칸, 켜짐\"으로 읽는다.", "재생 중 지금 칸은 읽지 않는다."],
      prompt: "장단 만들기(Step sequencer): 소리 이름, 16칸, 네 칸마다 나눔, 지금 칸, 빠르기, 재생, 줄 비우기, 보기 장단, 되돌리기. 상태는 stopped, playing, on, off, accent, current, empty, muted. 네 칸마다 나눈다.",
      source: 'mobile/StepSequencer.tsx',
      Demo: StepSequencerDemo,
    },
    {
      id: "piano-roll",
      name: "가락 그리기",
      english: "Piano roll",
      description: "어떤 음이 언제 얼마나 이어지는지 보고 고친다.",
      behavior: ["빈칸을 누르면 음이 생기고 누르면 고른다.", "고른 음은 화살표로 높이와 때를 옮기고 버튼으로도 된다.", "옮길 때 그 음을 짧게 들려줄지 고를 수 있다.", "조에 없는 음은 막지 않고 표시만 한다.", "같은 자리에 겹치면 하나로 합칠지 묻는다."],
      specs: [{ value: "글로도", label: "고른 음" }, { value: "화살표", label: "높이와 때" }],
      a11y: ["음은 때 순서의 목록으로도 있다.", "\"솔 4, 2번째 박, 한 박\"으로 읽는다.", "옮긴 뒤 새 음과 때를 알린다.", "건반 색만으로 음을 알리지 않는다."],
      prompt: "가락 그리기(Piano roll): 건반과 음 이름, 박 격자, 음 막대, 고른 음의 이름·때·길이·세기, 더하기·지우기, 맞춤 간격, 조에 맞는 음 표시, 되돌리기. 상태는 default, selected, playing, out-of-scale, overlapping, read-only, empty. 고른 음을 글로도 보인다.",
      source: 'mobile/PianoRoll.tsx',
      Demo: PianoRollDemo,
    },
    {
      id: "subtitle-editor",
      name: "자막 맞추기",
      english: "Subtitle editor",
      description: "자막의 글과 때를 맞추고 읽기 쉬운지 확인한다.",
      behavior: ["너무 빠르거나 긴 줄은 숫자와 고칠 방법을 함께 쓴다.", "한국어의 처음 값은 한 줄 16자, 두 줄, 1초에 12자이고 서비스가 바꿀 수 있다.", "기계가 받아쓴 줄은 사람이 확인할 때까지 표시한다.", "겹치면 앞 줄의 끝을 당길지 묻는다.", "소리 정보(\"문이 닫히는 소리\")도 넣을 수 있다."],
      specs: [{ value: "12자", label: "1초에" }, { value: "16자", label: "한 줄에" }],
      a11y: ["줄은 목록이고 때와 글 칸에 줄 번호가 이름으로 들어간다.", "문제는 칸에 잇고 문제 있는 줄로 건너뛸 수 있다.", "재생 중 지금 줄을 되풀이해 읽지 않는다."],
      prompt: "자막 맞추기(Subtitle editor): 지금 화면과 자막, 자막 줄 목록(처음·끝·글), 지금 때로 맞추기, 읽는 빠르기, 한 줄 글자 수, 나누기·합치기, 겹침 알림, 말하는 사람, 내보내기. 상태는 default, current, too-fast, too-long, overlap, empty-line, auto-made, saved, loading. 빠른 줄에 고칠 방법을 쓴다.",
      source: 'mobile/SubtitleEditor.tsx',
      Demo: SubtitleEditorDemo,
    },
    {
      id: "color-grade",
      name: "색 맞추기",
      english: "Color grade",
      description: "밝기와 색을 조금씩 바꾸며 처음과 견준다.",
      behavior: ["값은 -100에서 100까지이고 0이 처음이다.", "바뀐 값에만 \"처음으로\"를 보인다.", "견주기는 누르고 있기와 켜고 끄기 둘 다 된다.", "하얗게 날아간 곳은 무늬와 글로 알린다.", "보기 색을 고르면 막대가 그 값으로 움직여 무엇이 바뀌었는지 보인다."],
      specs: [{ value: "0", label: "처음 값" }, { value: "견주기", label: "누르면 바로" }],
      a11y: ["막대는 slider이고 \"따뜻함, 더하기 20\"으로 읽는다.", "견주는 중인지 알린다.", "미리보기에는 무엇이 찍혔는지 설명이 있다."],
      prompt: "색 맞추기(Color grade): 미리보기, 처음과 견주기, 밝기·또렷함·따뜻함·진하기 막대, 보기 색, 세기, 값마다 처음으로, 모두 처음으로, 되돌리기. 상태는 default, changed, comparing, preset, too-bright, saving, saved, failed, loading. 처음과 바로 견주게 한다.",
      source: 'mobile/ColorGrade.tsx',
      Demo: ColorGradeDemo,
    },
    {
      id: "export-queue",
      name: "내보내기",
      english: "Export queue",
      description: "어디에 쓸 파일인지 고르고 언제 끝나는지 안다.",
      behavior: ["\"긴 영상\", \"세로 짧은 영상\", \"소리만\"처럼 쓸 곳을 먼저 고르고 자세한 값은 접어 둔다.", "내보내기 전에 파일 크기와 남은 자리를 견준다.", "남은 시간은 어림이라고 쓴다.", "다른 화면으로 가도 이어진다.", "실패하면 까닭과 고칠 방법을 쓰고 거기서부터 다시 한다."],
      specs: [{ value: "쓸 곳", label: "먼저 고름" }, { value: "이어짐", label: "하나가 실패해도" }],
      a11y: ["진행은 progressbar이고 10%마다가 아니라 시작과 끝, 실패만 알린다.", "목록의 버튼 이름에 파일 이름을 넣는다."],
      prompt: "내보내기(Export queue): 쓸 곳 고르기, 크기와 모양, 어림 파일 크기, 줄 선 목록, 지금 하는 것과 남은 시간, 멈춤·다시·지우기, 끝난 파일 열기, 실패한 까닭. 상태는 idle, waiting, running, paused, done, failed, no-space, cancelled, offline. 쓸 곳으로 고르게 한다.",
      source: 'mobile/ExportQueue.tsx',
      Demo: ExportQueueDemo,
    },
  ],
} satisfies KitGroup;
