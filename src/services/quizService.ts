import { Question, Category, Difficulty } from '../types';
import { QUESTIONS_DATA } from '../data/questions';

export const fetchQuestions = async (category: Category, difficulty: Difficulty): Promise<Question[]> => {
  // Simulate network delay for realism
  await new Promise(resolve => setTimeout(resolve, 500));

  // Filter questions by category and difficulty
  // If no specific difficulty matches, fall back to any difficulty for that category to ensure we have questions
  let filtered = QUESTIONS_DATA.filter(q => q.category === category && q.difficulty === difficulty);
  
  if (filtered.length === 0) {
    // Fallback: try to get any questions for this category if exact difficulty match fails
    filtered = QUESTIONS_DATA.filter(q => q.category === category);
  }

  // Shuffle questions
  const shuffled = filtered.sort(() => Math.random() - 0.5);

  // Return top 5
  return shuffled.slice(0, 5);
};
