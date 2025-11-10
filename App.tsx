import React, { useState, useEffect } from 'react';
import { bibleOriginsSlides } from './data/slideData';
import type { Slide } from './types';
import { Slideshow } from './components/Slideshow';

const App: React.FC = () => {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  useEffect(() => {
    setSlides(bibleOriginsSlides);
  }, []);

  const handleNextSlide = () => {
    setCurrentSlideIndex((prevIndex) => Math.min(prevIndex + 1, slides.length - 1));
  };

  const handlePrevSlide = () => {
    setCurrentSlideIndex((prevIndex) => Math.max(prevIndex - 1, 0));
  };

  const renderContent = () => {
    if (slides.length > 0) {
      return (
        <Slideshow
          slide={slides[currentSlideIndex]}
          currentIndex={currentSlideIndex}
          totalSlides={slides.length}
          onNext={handleNextSlide}
          onPrev={handlePrevSlide}
        />
      );
    }
    
    return (
        <div className="flex flex-col items-center justify-center text-white text-center">
           <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-cyan-400"></div>
          <h2 className="text-2xl font-semibold mt-6">Cargando presentación...</h2>
        </div>
      );
  };

  return (
    <div className="bg-gray-900 h-screen w-screen flex flex-col font-sans text-white overflow-hidden">
        <header className="w-full text-center py-4 px-8 flex-shrink-0">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-wider">
                Explorador de los <span className="text-cyan-400">Orígenes Bíblicos</span>
            </h1>
            <p className="text-gray-400 mt-1 text-md">Un viaje interactivo a través de la historia de las Escrituras.</p>
        </header>
        <main className="flex-grow w-full p-4 md:p-6 lg:p-8">
            {renderContent()}
        </main>
    </div>
  );
};

export default App;
