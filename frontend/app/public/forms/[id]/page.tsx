'use client';

import { useState, useEffect } from 'react';
import { FormData, Question, Answer } from '@/app/types/forms';
import { useRouter } from 'next/navigation';
import ResponseCard from '@/app/components/ResponseCard';

export default function PublicFormPage({ params }: { params: Promise<{ id: string }> }) {
  const [form, setForm] = useState<FormData | null>(null);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formId, setFormId] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    const initializeForm = async () => {
      const resolvedParams = await params;
      setFormId(resolvedParams.id);
      
      try {
        const response = await fetch(`http://localhost:8080/public/forms/${resolvedParams.id}`);
        if (!response.ok) {
          throw new Error('Form not found or not published');
        }
        const formData = await response.json();
        setForm(formData);
      
        const initialAnswers: Answer[] = formData.questions.map((question: Question) => ({
          questionOrder: question.order,
          questionType: question.type,
          response: []
        }));
        setAnswers(initialAnswers);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    initializeForm();
  }, [params]);

  const updateAnswer = (questionIndex: number, value: string | string[]) => {
    const updatedAnswers = [...answers];
    if (Array.isArray(value)) {
      updatedAnswers[questionIndex].response = value;
    } else {
      updatedAnswers[questionIndex].response = [value];
    }
    setAnswers(updatedAnswers);
  };

  const handleCheckboxChange = (questionIndex: number, option: string, checked: boolean) => {
    const currentResponses = answers[questionIndex].response;
    let newResponses;
    
    if (checked) {
      newResponses = [...currentResponses, option];
    } else {
      newResponses = currentResponses.filter(resp => resp !== option);
    }
    
    updateAnswer(questionIndex, newResponses);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    if (!formId) {
      setError('Form ID not available');
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch(`http://localhost:8080/forms/${formId}/responses`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          answers: answers,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      setSubmitted(true);
    } catch (err: any) {
      setError('Failed to submit form: ' + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-red-600 mb-4">Error</h1>
          <p className="text-gray-600 mb-4">{error}</p>
          <button 
            onClick={() => router.push('/')}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg">
          <div className="text-green-500 text-6xl mb-4">✓</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Thank You!</h1>
          <p className="text-gray-600 mb-6">Your response has been submitted successfully.</p>
          <button 
            onClick={() => router.push('/')}
            className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg"
          >
            Close
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white shadow-lg rounded-lg border border-gray-200">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6 rounded-t-lg">
            <h1 className="text-3xl font-bold mb-2">{form?.title}</h1>
            <p className="text-blue-100 text-lg">{form?.description}</p>
          </div>

          <form onSubmit={handleSubmit} className="p-6">
            <div className="space-y-6">
              {form?.questions.map((question: Question, index: number) => (
                <ResponseCard
                  key={index}
                  question={question}
                  questionIndex={index}
                  onUpdateAnswer={updateAnswer}
                  onCheckboxChange={handleCheckboxChange}
                />
              ))}
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="submit"
                disabled={submitting}
                className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white px-8 py-3 rounded-lg font-medium text-lg transition-colors"
              >
                {submitting ? 'Submitting...' : 'Submit Response'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}