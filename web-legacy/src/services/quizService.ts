import { Question, Category, Difficulty } from '../types';
import { Timestamp } from 'firebase/firestore';

// Mock data generator
const generateMockQuestions = (category: Category, difficulty: Difficulty): Question[] => {
  return Array.from({ length: 5 }).map((_, index) => ({
    id: `${category}-${difficulty}-${index}`,
    category,
    difficulty,
    questionText: `This is a sample ${difficulty} question about ${category} #${index + 1}?`,
    options: ['Correct Answer', 'Wrong Answer 1', 'Wrong Answer 2', 'Wrong Answer 3'].sort(() => Math.random() - 0.5),
    correctAnswerIndex: 0, // In real app, we'd need to track the correct string or index after shuffle
    explanation: 'This is the explanation for the correct answer.',
    timeLimit: 30,
    createdAt: Timestamp.now()
  }));
};

// Better mock data with correct answers tracking
const MOCK_QUESTIONS: Record<string, Question[]> = {
  'logic-medium': [
    {
      id: 'q1',
      category: 'logic',
      difficulty: 'medium',
      questionText: 'What comes next in the sequence: 2, 4, 8, 16, ?',
      options: ['24', '32', '20', '18'],
      correctAnswerIndex: 1, // 32
      explanation: 'Each number doubles the previous one (powers of 2)',
      timeLimit: 30,
      createdAt: Timestamp.now()
    },
    {
      id: 'q2',
      category: 'logic',
      difficulty: 'medium',
      questionText: 'If all Bloops are Razzies and all Razzies are Lazzies, are all Bloops Lazzies?',
      options: ['Yes', 'No', 'Maybe', 'Impossible to tell'],
      correctAnswerIndex: 0,
      explanation: 'Transitive property of logic: A -> B, B -> C, therefore A -> C.',
      timeLimit: 30,
      createdAt: Timestamp.now()
    }
  ]
};

export const fetchQuestions = async (category: Category, difficulty: Difficulty): Promise<Question[]> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const key = `${category}-${difficulty}`;
  if (MOCK_QUESTIONS[key]) {
    return MOCK_QUESTIONS[key];
  }

  // Fallback to generated questions if no specific mock data
  return generateMockQuestions(category, difficulty).map(q => {
    // Fix the correct answer index for generated questions since we shuffled options
    const correctOption = 'Correct Answer';
    const newIndex = q.options.indexOf(correctOption);
    return { ...q, correctAnswerIndex: newIndex };
  });
};
