'use client';

import { useState, useEffect } from 'react';
import { createForms, getDraftByID, updateDrafts } from '../../../lib/api';
import { Question } from '../../../types/forms';
import { useRouter, useParams } from 'next/navigation';
import QuestionCard from '../../../components/QuestionCard';
import { createDragHandlers, createQuestionHandlers } from '../../../utils/dragHelpers';
import { checkFormCompleteness } from '../../../utils/formValidation';

export default function UpdateDraftPage() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [showQuestionTypes, setShowQuestionTypes] = useState(false);
  const [loading, setLoading] = useState(true);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState('');
  const router = useRouter();
  const params = useParams();
  const draftId = params.id as string;

  useEffect(() => {
    const loadDraft = async () => {
      try {
        const draft = await getDraftByID(draftId);
        setTitle(draft.title);
        setDescription(draft.description);
        setQuestions(draft.questions);
        setLoading(false);
      } catch (err: any) {
        alert('Error loading draft: ' + err.message);
        router.push('/drafts');
      }
    };
    
    if (draftId) {
      loadDraft();
    }
  }, [draftId, router]);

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
      if (isDraft) {
        await updateDrafts(draftId, {
          title,
          description,
          questions,
          createdBy: 'System',
          createdTime: new Date(),
          isDraft: true,
        });
        router.push('/drafts');
      } else {
        await updateDrafts(draftId, {
          title,
          description,
          questions,
          createdBy: 'System',
          createdTime: new Date(),
          isDraft: false,
        });
        router.push('/forms');
      }
    } catch (err: any) {
      setErrorMessage('Error: ' + err.message);
    }
  };

  if (loading) {
    return (
      <main className="p-6 bg-gray-100 min-h-screen">
        <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg">
          <div className="text-center">Loading draft...</div>
        </div>
      </main>
    );
  }

  return (
    <main className="p-6 bg-gray-100 min-h-screen">
      <div className="max-w-2xl mx-auto bg-white p-6 rounded-lg">
        <h1 className="text-2xl font-bold mb-6">Update Draft</h1>

        <form onSubmit={(e) => { e.preventDefault(); handleSubmit(false); }}>
          <div className="mb-4">
            <label className="block text-sm font-bold mb-2">Title</label>
            <input
              type="text"
              placeholder="Enter form title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded"
              required
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-bold mb-2">Description</label>
            <textarea
              placeholder="Enter form description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded h-20"
              required
            />
          </div>

          {!showQuestionTypes && (
            <button
              type="button"
              onClick={() => setShowQuestionTypes(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded mb-4 hover:bg-blue-600"
            >
              Add Question
            </button>
          )}

          {showQuestionTypes && (
            <div className="bg-gray-50 p-4 rounded mb-4">
              <h3 className="font-bold mb-3">Choose Question Type:</h3>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => addQuestion('text')}
                  className="block w-full p-3 text-left border rounded hover:bg-blue-50"
                >
                  <strong>Question</strong> - Text answer
                </button>
                
                <button
                  type="button"
                  onClick={() => addQuestion('multiple_choice')}
                  className="block w-full p-3 text-left border rounded hover:bg-blue-50"
                >
                  <strong>Multiple Choice</strong> - Pick one option
                </button>
                
                <button
                  type="button"
                  onClick={() => addQuestion('checkbox')}
                  className="block w-full p-3 text-left border rounded hover:bg-blue-50"
                >
                  <strong>Checkbox</strong> - Pick multiple options
                </button>
                
                <button
                  type="button"
                  onClick={() => addQuestion('rating')}
                  className="block w-full p-3 text-left border rounded hover:bg-blue-50"
                >
                  <strong>Rating (1-5)</strong> - Rate from 1 to 5
                </button>
              </div>
              
              <button
                type="button"
                onClick={() => setShowQuestionTypes(false)}
                className="mt-3 text-gray-600 hover:text-gray-800"
              >
                Cancel
              </button>
            </div>
          )}

          {questions.length > 0 && (
            <div className="mb-6">
              <h3 className="font-bold mb-3">Your Questions:</h3>
              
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
            </div>
          )}

          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => handleSubmit(true)}
              className="flex-1 bg-gray-500 text-white p-3 rounded font-bold hover:bg-gray-600"
            >
              Update Draft
            </button>
            <button
              id="create"
              type="submit"
              className="flex-1 bg-green-500 text-white p-3 rounded font-bold hover:bg-green-600"
            >
              Publish Form
            </button>
          </div>
          {errorMessage && (
            <div className="mt-4">
              <p className="text-red-500 text-center">{errorMessage}</p>
            </div>
          )}
        </form>
      </div>
    </main>
  );
}
