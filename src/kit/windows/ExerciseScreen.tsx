import { ExerciseScreen } from '../common/Gym';

/** 운동 전 여쭙기(Exercise screen)의 windows 예제. 동작은 common/Gym.tsx 에 있다. */
export function Demo({ thumb = false }: { thumb?: boolean } = {}) {
  return <ExerciseScreen thumb={thumb} />;
}
