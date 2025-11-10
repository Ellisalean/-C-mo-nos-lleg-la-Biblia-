export interface ContentSlide {
  type: 'content';
  title: string;
  content: string[];
  imageUrl: string;
}

export interface TriviaQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export interface TriviaSlide {
  type: 'trivia';
  title: string;
  questions: TriviaQuestion[];
  imageUrl: string;
}

export type Slide = ContentSlide | TriviaSlide;
