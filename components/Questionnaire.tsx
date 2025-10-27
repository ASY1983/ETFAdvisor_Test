import React, { useState } from 'react';
import type { Answer, Question } from '../types';
import { QUESTIONS } from '../constants';

interface QuestionnaireProps {
  onSubmit: (answers: Answer[]) => void;
}

const Questionnaire: React.FC<QuestionnaireProps> = ({ onSubmit }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, Answer>>({});

  const handleSelect = (question: Question, option: { text: string; value: string; }) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [question.id]: {
        questionId: question.id,
        questionText: question.text,
        answerText: option.text,
        value: option.value,
      }
    }));
  };

  const allQuestionsAnswered = Object.keys(selectedAnswers).length === QUESTIONS.length;

  const handleSubmit = () => {
    if (allQuestionsAnswered) {
      onSubmit(Object.values(selectedAnswers));
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto p-6 md:p-8 bg-white rounded-2xl shadow-md border border-gray-200 animate-fade-in-up">
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Create Your Profile</h1>
        <p className="text-gray-600">Answer 5 questions to create your investment profile.</p>
      </div>

      <div className="space-y-8">
        {QUESTIONS.map((question) => (
          <div key={question.id}>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">{question.text}</h3>
            <div className="flex flex-col sm:flex-row gap-3">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswers[question.id]?.value === option.value;
                return (
                  <button
                    key={index}
                    onClick={() => handleSelect(question, option)}
                    className={`w-full text-center p-3 rounded-lg border-2 transition-all duration-200 text-sm
                      ${isSelected 
                        ? 'bg-teal-600 border-teal-600 text-white font-semibold' 
                        : 'bg-gray-100 border-gray-100 hover:border-teal-500 text-gray-700'
                      }`}
                  >
                    {option.text}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <button
          onClick={handleSubmit}
          disabled={!allQuestionsAnswered}
          className="bg-teal-700 text-white font-semibold py-3 px-10 rounded-lg shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-opacity-50 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          View Recommendations
        </button>
      </div>
    </div>
  );
};

export default Questionnaire;