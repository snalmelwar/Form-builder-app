'use client';

import { useState } from 'react';
import { createForms } from '@/app/lib/api';
import { Question } from '@/app/types/forms';
import { useRouter } from 'next/navigation';
import QuestionCard from '@/app/components/QuestionCard';
import { createDragHandlers, createQuestionHandlers } from '@/app/utils/dragHelpers';
import { checkFormCompleteness } from '@/app/utils/formValidation';
import Link from 'next/link';

export default function CreateFormPage() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [questions, setQuestions] = useState<Question[]>([]);
    const [showQuestionTypes, setShowQuestionTypes] = useState(false);
    const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
    const [errorMessage, setErrorMessage] = useState('');

    const router = useRouter();

    const questionHandlers = createQuestionHandlers(questions, setQuestions);
    const dragHandlers = createDragHandlers(draggedIndex, setDraggedIndex, questions, setQuestions);

    const addQuestion = (type: string) => {
        questionHandlers.addQuestion(type);
        setShowQuestionTypes(false);
    };


  const handleSubmit = async (isDraft: boolean) => {
    setErrorMessage('');
    
    if (!title.trim() || !description.trim() || questions.length === 0) {
      setErrorMessage('This form is empty and you cannot submit it. Please fill in all required fields.');
      return;
    }

    if (!isDraft) {
      const isFormComplete = checkFormCompleteness(title, description, questions);
      if (!isFormComplete) {
        setErrorMessage('Form is not in valid format. Please make sure all fields are entered.');
        return;
      }
    }

    try {
      const createdForm = await createForms({
        title,
        description,
        questions,
        createdBy: 'System',
        createdTime: new Date(),
        isDraft,
      });
      if (isDraft) {
        router.push(`/drafts/${createdForm._id}`);
      } else {
        router.push(`/forms/${createdForm._id}`);
      }
    } catch (err: any) {
      setErrorMessage('Error: ' + err.message);
    }
  };

  return (
    <main>
        <div className="border-b border-gray-200 px-10 py-8 text-center">
          <div className="flex justify-between items-center mb-2">
        <Link href="/" className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">
          ← Home
        </Link>
      </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">Create New Form</h1>
        <p className="text-gray-600 text-lg">Build your custom form</p>
        </div>
        <form onSubmit={(e) => { e.preventDefault(); handleSubmit(false); }}>
            <div className="mb-10">
                <label className="block text-base font-medium text-gray-900 mb-4">Form Title</label>
                <input
                    type="text"
                    placeholder="Enter form title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full p-5 border border-gray-300 rounded-lg text-base focus:border-blue-500 focus:outline-none transition-colors"
                    required
                />
            </div>
            <br></br>
            <div className="mb-12">
                <label className="block text-base font-medium text-gray-900 mb-4">Description</label>
                <textarea
                    placeholder="Describe what this form is about"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full p-5 border border-gray-300 rounded-lg text-base focus:border-blue-500 focus:outline-none transition-colors"
                    required
                />
            </div>
            <br></br>
            {!showQuestionTypes && (
                <button
                    type="button"
                    onClick={() => setShowQuestionTypes(true)}
                    className="bg-blue-500 text-white px-8 py-4 rounded-lg text-base font-medium hover:bg-blue-600 transition-colors mb-10"
                >
                Add Question
                </button>
            )}
            <br></br>
            {showQuestionTypes && (
                <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 mb-12">
                    <h3 className="text-lg font-medium text-gray-900 mb-6">Choose Question Type</h3>
                    <div className="grid grid-cols-2 gap-3 mb-6">
                        <button
                            type="button"
                            onClick={() => addQuestion('text')}
                            className="p-3 text-center border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-white transition-all"
                            >
                            <div className="text-sm font-medium text-gray-900">Text</div>
                        </button>
                
                        <button
                            type="button"
                            onClick={() => addQuestion('multiple_choice')}
                            className="p-3 text-center border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-white transition-all"
                        >
                            <div className="text-sm font-medium text-gray-900">Multiple Choice</div>
                        </button>
                
                        <button
                            type="button"
                            onClick={() => addQuestion('checkbox')}
                            className="p-3 text-center border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-white transition-all"
                        >
                            <div className="text-sm font-medium text-gray-900">Checkbox</div>
                        </button>
                
                        <button
                            type="button"
                            onClick={() => addQuestion('rating')}
                            className="p-3 text-center border border-gray-300 rounded-lg hover:border-blue-500 hover:bg-white transition-all"
                        >
                            <div className="text-sm font-medium text-gray-900">Rating (1-5)</div>
                        </button>
                    </div>
              
                    <button
                        type="button"
                        onClick={() => setShowQuestionTypes(false)}
                        className="text-gray-600 hover:text-gray-800 font-medium transition-colors"
                    >
                        Cancel
                    </button>
                </div>
            )}
            {questions.length > 0 && (
              <div className="mb-12">
                <h3 className="text-2xl font-semibold text-gray-900 mb-10">Your Questions</h3>          
                  {questions.map((question, questionIndex) => (
                    <QuestionCard
                      key={questionIndex}
                      question={question}
                      questionIndex={questionIndex}
                      onUpdateQuestionText={questionHandlers.updateQuestionText}
                      onRemoveQuestion={questionHandlers.removeQuestion}
                      onAddOption={questionHandlers.addOption}
                      onUpdateOption={questionHandlers.updateOption}
                      onDragStart={dragHandlers.handleDragStart}
                      onDragEnd={dragHandlers.handleDragEnd}
                      onDragOver={dragHandlers.handleDragOver}
                      onDrop={dragHandlers.handleDrop}
                      isDragging={draggedIndex === questionIndex}
                    />
                  ))}
                <br></br>
              </div>
            )}
            <br></br>
            <div className="mt-16 pt-8 border-t border-gray-200">
              <div className="flex flex-col sm:flex-row gap-6">
                <button
                  type="button"
                  onClick={() => handleSubmit(true)}
                  className="flex-1 bg-gray-500 text-white py-4 px-8 rounded-lg text-base font-medium hover:bg-gray-600 transition-colors"
                >
                  Save as Draft
                </button>
                <button
                  id="create"
                  type="submit"
                  className="flex-1 bg-blue-500 text-white py-4 px-8 rounded-lg text-base font-medium hover:bg-blue-600 transition-colors"
                >
                  Create Form
                </button>
              </div>
              {errorMessage && (
                <div className="mt-4">
                  <p className="text-red-500 text-center">{errorMessage}</p>
                </div>
              )}
            </div>
        </form>
    </main>
  )
}