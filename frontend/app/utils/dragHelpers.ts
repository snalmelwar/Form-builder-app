import { Question } from '@/app/types/forms';

export interface DragHandlers {
  handleDragStart: (e: React.DragEvent, index: number) => void;
  handleDragEnd: () => void;
  handleDragOver: (e: React.DragEvent) => void;
  handleDrop: (e: React.DragEvent, dropIndex: number) => void;
}

export const createDragHandlers = (
  draggedIndex: number | null,
  setDraggedIndex: (index: number | null) => void,
  questions: Question[],
  setQuestions: (questions: Question[]) => void
): DragHandlers => {
  
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', index.toString());
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    
    if (draggedIndex === null || draggedIndex === dropIndex) {
      return;
    }

    const updatedQuestions = [...questions];
    const [draggedQuestion] = updatedQuestions.splice(draggedIndex, 1);
    updatedQuestions.splice(dropIndex, 0, draggedQuestion);

    const reorderedQuestions = updatedQuestions.map((question, index) => ({
      ...question,
      order: index + 1
    }));

    setQuestions(reorderedQuestions);
    setDraggedIndex(null);
  };

  return {
    handleDragStart,
    handleDragEnd,
    handleDragOver,
    handleDrop
  };
};

export const createQuestionHandlers = (
  questions: Question[],
  setQuestions: (questions: Question[]) => void
) => {
  
  const addQuestion = (type: string) => {
    const newQuestion: Question = {
      order: questions.length + 1,
      type: type,
      questionText: '',
      options: []
    };
    
    setQuestions([...questions, newQuestion]);
  };

  const updateQuestionText = (questionIndex: number, newText: string) => {
    const updatedQuestions = [...questions];
    updatedQuestions[questionIndex].questionText = newText;
    setQuestions(updatedQuestions);
  };

  const removeQuestion = (questionIndex: number) => {
    const updatedQuestions = questions.filter((_, index) => index !== questionIndex);
    const reorderedQuestions = updatedQuestions.map((question, index) => ({
      ...question,
      order: index + 1
    }));
    setQuestions(reorderedQuestions);
  };

  const addOption = (questionIndex: number) => {
    const updatedQuestions = [...questions];
    updatedQuestions[questionIndex].options.push('');
    setQuestions(updatedQuestions);
  };

  const updateOption = (questionIndex: number, optionIndex: number, newText: string) => {
    const updatedQuestions = [...questions];
    updatedQuestions[questionIndex].options[optionIndex] = newText;
    setQuestions(updatedQuestions);
  };

  return {
    addQuestion,
    updateQuestionText,
    removeQuestion,
    addOption,
    updateOption
  };
};