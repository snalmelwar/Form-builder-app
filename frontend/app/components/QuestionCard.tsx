'use client';

import { useState } from 'react';
import { Question } from '../types/forms';

interface QuestionCardProps {
  question: Question;
  questionIndex: number;
  onUpdateQuestionText: (questionIndex: number, newText: string) => void;
  onRemoveQuestion: (questionIndex: number) => void;
  onAddOption: (questionIndex: number) => void;
  onUpdateOption: (questionIndex: number, optionIndex: number, newText: string) => void;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragEnd: (e: React.DragEvent) => void;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent, dropIndex: number) => void;
  isDragging: boolean;
}

export default function QuestionCard({
  question,
  questionIndex,
  onUpdateQuestionText,
  onRemoveQuestion,
  onAddOption,
  onUpdateOption,
  onDragStart,
  onDragEnd,
  onDragOver,
  onDrop,
  isDragging,
}: QuestionCardProps) {
  const getQuestionTypeLabel = (type: string) => {
    switch (type) {
      case 'text':
        return 'Text Question';
      case 'multiple_choice':
        return 'Multiple Choice';
      case 'checkbox':
        return 'Checkbox';
      case 'rating':
        return 'Rating (1-5)';
      default:
        return type;
    }
  };

  return (
    <div 
      className={`bg-white p-8 rounded-lg border mb-10 transition-all cursor-move ${
        isDragging 
          ? 'border-blue-500 shadow-lg opacity-50 transform rotate-2' 
          : 'border-gray-200 hover:border-gray-300 hover:shadow-md'
      }`}
      draggable
      onDragStart={(e) => onDragStart(e, questionIndex)}
      onDragEnd={onDragEnd}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, questionIndex)}
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className="text-gray-400 cursor-grab active:cursor-grabbing">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="9" cy="12" r="1"/>
              <circle cx="9" cy="5" r="1"/>
              <circle cx="9" cy="19" r="1"/>
              <circle cx="15" cy="12" r="1"/>
              <circle cx="15" cy="5" r="1"/>
              <circle cx="15" cy="19" r="1"/>
            </svg>
          </div>
          <span className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium">
            {getQuestionTypeLabel(question.type)}
          </span>
        </div>
        <button
          type="button"
          onClick={() => onRemoveQuestion(questionIndex)}
          className="text-red-600 hover:text-red-700 font-medium hover:bg-red-50 px-4 py-2 rounded-lg transition-all"
        >
          Remove
        </button>
      </div>

      <input
        type="text"
        placeholder={`Question ${questionIndex + 1} text`}
        value={question.questionText}
        onChange={(e) => onUpdateQuestionText(questionIndex, e.target.value)}
        className="w-full p-5 border border-gray-300 rounded-lg mb-6 text-base focus:border-blue-500 focus:outline-none transition-colors"
        required
      />

      {(question.type === 'multiple_choice' || question.type === 'checkbox') && (
        <div className="bg-gray-50 p-6 rounded-lg">
          <p className="text-base font-medium text-gray-900 mb-4">Options</p>
          <div className="space-y-4">
            {question.options.map((option, optionIndex) => (
              <input
                key={optionIndex}
                type="text"
                placeholder={`Option ${optionIndex + 1}`}
                value={option}
                onChange={(e) => onUpdateOption(questionIndex, optionIndex, e.target.value)}
                className="w-full p-4 border border-gray-300 rounded-lg text-base focus:border-blue-500 focus:outline-none transition-colors"
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => onAddOption(questionIndex)}
            className="text-blue-600 hover:text-blue-700 font-medium hover:bg-blue-50 px-4 py-2 rounded-lg transition-all mt-4"
          >
            Add option
          </button>
        </div>
      )}
    </div>
  );
}