import React from 'react';
import type { Slide } from '../types';
import { Trivia } from './Trivia';

interface SlideshowProps {
  slide: Slide;
  currentIndex: number;
  totalSlides: number;
  onNext: () => void;
  onPrev: () => void;
}

export const Slideshow: React.FC<SlideshowProps> = ({ slide, currentIndex, totalSlides, onNext, onPrev }) => {
  return (
    <div className="bg-gray-800 rounded-xl shadow-2xl h-full flex flex-col overflow-hidden">
      <div className="flex-grow flex flex-col md:flex-row-reverse overflow-hidden">
        {/* Image panel */}
        <div className="w-full md:w-1/2 flex-shrink-0 relative h-64 md:h-full">
          <img src={slide.imageUrl} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-800 via-gray-800/50 to-transparent md:bg-gradient-to-r md:from-gray-800 md:to-transparent"></div>
        </div>

        {/* Content panel */}
        <div className="w-full md:w-1/2 p-6 lg:p-10 flex flex-col justify-center overflow-y-auto custom-scrollbar relative">
          {slide.type === 'content' && (
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-cyan-400 mb-4 tracking-tight">{slide.title}</h2>
              <div className="space-y-6 text-gray-300 text-xl lg:text-2xl">
                {slide.content.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </div>
          )}
          {slide.type === 'trivia' && (
            <Trivia title={slide.title} questions={slide.questions} />
          )}
        </div>
      </div>

      {/* Footer with navigation */}
      <div className="flex-shrink-0 bg-gray-800/50 border-t border-gray-700 p-4 flex items-center justify-between">
        <button
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="bg-gray-700 hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Anterior
        </button>
        <span className="text-gray-400 text-sm">
          Diapositiva {currentIndex + 1} de {totalSlides}
        </span>
        <button
          onClick={onNext}
          disabled={currentIndex === totalSlides - 1}
          className="bg-cyan-500 hover:bg-cyan-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Siguiente
        </button>
      </div>
    </div>
  );
};
