import { CurriculumModule, Lesson } from '../types';
import { CURRICULUM_PART_1 } from './curriculumPart1';
import { CURRICULUM_PART_2 } from './curriculumPart2';

export const CURRICULUM_MODULES: CurriculumModule[] = [
  ...CURRICULUM_PART_1,
  ...CURRICULUM_PART_2,
];

export const ALL_LESSONS: Lesson[] = CURRICULUM_MODULES.flatMap((m) => m.lessons);

export function getLessonById(id: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.id === id);
}

export function getModuleById(id: string): CurriculumModule | undefined {
  return CURRICULUM_MODULES.find((m) => m.id === id);
}

export function getNextLesson(currentLessonId: string): Lesson | undefined {
  const idx = ALL_LESSONS.findIndex((l) => l.id === currentLessonId);
  if (idx === -1 || idx + 1 >= ALL_LESSONS.length) return undefined;
  return ALL_LESSONS[idx + 1];
}
