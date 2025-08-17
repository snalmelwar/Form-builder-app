'use client';

import Link from 'next/link';
import { FormData, Question } from '../types/forms';
import { updateDrafts } from '../lib/api';
import { useRouter } from 'next/navigation';

export default function FormDisplay( { form, isDraft = false }: { form: FormData, isDraft?: boolean } ) {
    const router = useRouter();
    
    const handlePublish = async () => {
        form.isDraft = false
        try {
            await updateDrafts(form._id, form);
            router.push('/forms');
        } catch (error: any) {
            alert('Error publishing draft: ' + error.message);
        }
    };

    const handleShare = async () => {
        const shareUrl = `${window.location.origin}/public/forms/${form._id}`;
        try {
            await navigator.clipboard.writeText(shareUrl);
            alert('Share link copied to clipboard!');
        } catch (err) {
            const textArea = document.createElement('textarea');
            textArea.value = shareUrl;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('Share link copied to clipboard!');
        }
    };
    
    return (
    <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-lg border border-gray-200">
      <div className="bg-gray-50 px-6 py-3 border-b border-gray-200">
        <Link href="/" className="text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">
          ← Home
        </Link>
      </div>
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white p-6">
        <h2 className="text-2xl font-bold mb-2">{form.title}</h2>
        <p className="text-blue-100 text-lg">{form.description}</p>
      </div>
      <div className="p-6">
      <div className="space-y-6">
        {form.questions.map((question: Question, index: number) => (
          <div key={index} className="bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-sm">
            <h4 className="text-lg font-semibold mb-4 text-gray-800">
              {index + 1}. {question.questionText}
            </h4>
            
            {(question.type === 'text' || !['multiple_choice', 'checkbox', 'rating'].includes(question.type)) && (
              <div>
                <input
                  type="text"
                  placeholder="Enter your answer..."
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                />
              </div>
            )}
            
            {question.type === 'multiple_choice' && (
              <div className="space-y-3">
                {question.options.map((option: string, optionIndex: number) => (
                  <label key={optionIndex} className="flex items-center space-x-3 cursor-pointer hover:bg-white p-2 rounded-md transition-colors">
                    <input
                      type="radio"
                      name={`question-${index}`}
                      value={option}
                      className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            )}
            
            {question.type === 'checkbox' && (
              <div className="space-y-3">
                {question.options.map((option: string, optionIndex: number) => (
                  <label key={optionIndex} className="flex items-center space-x-3 cursor-pointer hover:bg-white p-2 rounded-md transition-colors">
                    <input
                      type="checkbox"
                      value={option}
                      className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-gray-700">{option}</span>
                  </label>
                ))}
              </div>
            )}
            
            {question.type === 'rating' && (
              <div>
                <div className="flex items-center space-x-6">
                  <span className="text-sm text-gray-600 font-medium">Poor</span>
                  <div className="flex space-x-3">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <label key={rating} className="flex flex-col items-center space-y-1 cursor-pointer">
                        <input
                          type="radio"
                          name={`rating-${index}`}
                          value={rating}
                          className="h-4 w-4 text-blue-600 border-gray-300 focus:ring-blue-500"
                        />
                        <span className="text-sm font-medium text-gray-700">{rating}</span>
                      </label>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 font-medium">Excellent</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      </div>
      <br></br>
      <div className="bg-gray-50 px-6 py-4 rounded-b-lg border-t border-gray-200">
        {isDraft ? (
          <div className="flex flex-wrap gap-3">
            <Link href={`/drafts/${form._id}/edit`}>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                Edit Draft
              </button>
            </Link>
            <button 
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              onClick={handlePublish}
            >
              Publish Form
            </button>
          </div>
        ) : (
          <div className="flex flex-wrap gap-3">
            <Link href={`/dashboard/${form._id}`}>
              <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
                View Dashboard
              </button>
            </Link>
            <button 
              onClick={handleShare}
              className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
            >
              Share Form
            </button>
          </div>
        )}
      </div>
    </div>
    );
}