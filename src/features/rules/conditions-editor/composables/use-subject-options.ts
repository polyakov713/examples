import { CONDITION_SUBJECTS } from '@/entities/condition-subject';

export function useSubjectOptions() {
  const subjectOptions = CONDITION_SUBJECTS.map((item) => ({
    value: item.value,
    text: item.title,
  }));

  return {
    subjectOptions,
  };
}
