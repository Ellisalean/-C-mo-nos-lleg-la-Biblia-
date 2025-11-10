import React, { useState } from 'react';
import type { TriviaQuestion } from '../types';

interface TriviaProps {
  title: string;
  questions: TriviaQuestion[];
}

export const Trivia: React.FC<TriviaProps> = ({ title, questions }) => {
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number | null }>({});
  const [showResults, setShowResults] = useState(false);

  const handleSelectAnswer = (questionIndex: number, optionIndex: number) => {
    if (showResults) return;
    setSelectedAnswers(prev => ({ ...prev, [questionIndex]: optionIndex }));
  };

  const getOptionClasses = (questionIndex: number, optionIndex: number) => {
    if (!showResults) {
      return `bg-gray-700 hover:bg-gray-600 ${selectedAnswers[questionIndex] === optionIndex ? 'ring-2 ring-cyan-400' : ''}`;
    }
    const isCorrect = questions[questionIndex].correctAnswerIndex === optionIndex;
    const isSelected = selectedAnswers[questionIndex] === optionIndex;

    if (isCorrect) return 'bg-green-500/50 ring-2 ring-green-400';
    if (isSelected && !isCorrect) return 'bg-red-500/50 ring-2 ring-red-400';
    return 'bg-gray-700 opacity-60';
  };

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-3xl lg:text-4xl font-bold text-cyan-400 mb-6 tracking-tight flex-shrink-0">{title}</h2>
      <div className="space-y-6 overflow-y-auto flex-grow custom-scrollbar pr-2">
        {questions.map((q, qIndex) => (
          <div key={qIndex}>
            <p className="font-semibold text-gray-200 mb-3 text-lg">{q.question}</p>
            <div className="space-y-2">
              {q.options.map((option, oIndex) => (
                <button
                  key={oIndex}
                  onClick={() => handleSelectAnswer(qIndex, oIndex)}
                  disabled={showResults}
                  className={`w-full text-left p-3 rounded-lg transition-all duration-200 ${getOptionClasses(qIndex, oIndex)}`}
                >
                  {option}
                </button>
              ))}
            </div>
            {showResults && (
                 <div className="mt-2 p-2 text-sm text-cyan-200 bg-gray-700/50 rounded-md">
                    <strong>Explicación:</strong> {q.explanation}
                </div>
            )}
          </div>
        ))}
      </div>
      <div className="mt-6 flex-shrink-0">
        <button
          onClick={() => setShowResults(true)}
          disabled={showResults}
          className="w-full bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors"
        >
          {showResults ? 'Respuestas Mostradas' : 'Comprobar Respuestas'}
        </button>
      </div>
    </div>
  );
};
