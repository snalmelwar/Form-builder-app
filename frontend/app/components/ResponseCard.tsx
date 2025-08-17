'use client';

import { Question } from '../types/forms';

interface ResponseCardProps {
  question: Question;
  questionIndex: number;
  onUpdateAnswer: (questionIndex: number, value: string | string[]) => void;
  onCheckboxChange: (questionIndex: number, option: string, checked: boolean) => void;
}

export default function ResponseCard({
  question,
  questionIndex,
  onUpdateAnswer,
  onCheckboxChange,
}: ResponseCardProps) {
  return (
    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200 shadow-sm">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">
        {questionIndex + 1}. {question.questionText}
        <span className="text-red-500 ml-1">*</span>
      </h3>

      {(question.type === 'text' || !['multiple_choice', 'checkbox', 'rating'].includes(question.type)) && (
        <input
          type="text"
          placeholder="Enter your answer..."
          className="w-full p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          onChange={(e) => onUpdateAnswer(questionIndex, e.target.value)}
        />
      )}

      {question.type === 'multiple_choice' && (
        <div className="space-y-3">
          {question.options.map((option: string, optionIndex: number) => (
            <label key={optionIndex} className="flex items-center space-x-3 cursor-pointer hover:bg-white p-2 rounded-md">
              <input
                type="radio"
                name={`question-${questionIndex}`}
                value={option}
                className="h-4 w-4 text-blue-600"
                onChange={(e) => onUpdateAnswer(questionIndex, e.target.value)}
              />
              <span className="text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      )}

      {question.type === 'checkbox' && (
        <div className="space-y-3">
          {question.options.map((option: string, optionIndex: number) => (
            <label key={optionIndex} className="flex items-center space-x-3 cursor-pointer hover:bg-white p-2 rounded-md">
              <input
                type="checkbox"
                value={option}
                className="h-4 w-4 text-blue-600"
                onChange={(e) => onCheckboxChange(questionIndex, option, e.target.checked)}
              />
              <span className="text-gray-700">{option}</span>
            </label>
          ))}
        </div>
      )}

      {question.type === 'rating' && (
        <div className="flex items-center space-x-6">
          <span className="text-sm text-gray-600 font-medium">Poor</span>
          <div className="flex space-x-3">
            {[1, 2, 3, 4, 5].map((rating) => (
              <label key={rating} className="flex flex-col items-center space-y-1 cursor-pointer">
                <input
                  type="radio"
                  name={`rating-${questionIndex}`}
                  value={rating.toString()}
                  className="h-4 w-4 text-blue-600"
                  onChange={(e) => onUpdateAnswer(questionIndex, e.target.value)}
                />
                <span className="text-sm font-medium text-gray-700">{rating}</span>
              </label>
            ))}
          </div>
          <span className="text-sm text-gray-600 font-medium">Excellent</span>
        </div>
      )}
    </div>
  );
}