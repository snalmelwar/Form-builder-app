import { Question } from '@/app/types/forms';

export const checkFormCompleteness = (
  title: string,
  description: string,
  questions: Question[]
): boolean => {
  if (!title.trim() || !description.trim()) {
    return false;
  }

  if (questions.length === 0) {
    return false;
  }

  for (const question of questions) {
    if (!question.questionText.trim()) {
      return false;
    }

    if (question.type === 'multiple_choice' || question.type === 'checkbox') {
      const validOptions = question.options.filter(opt => opt.trim().length > 0);
      if (validOptions.length < 2) {
        return false;
      }

      const uniqueOptions = new Set(validOptions.map(opt => opt.trim().toLowerCase()));
      if (uniqueOptions.size !== validOptions.length) {
        return false;
      }
    }
  }

  return true;
};