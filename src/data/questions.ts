import { Question, Category, Difficulty } from '../types';
import { Timestamp } from 'firebase/firestore';

const createQuestion = (
  id: string,
  category: Category,
  difficulty: Difficulty,
  questionText: string,
  options: string[],
  correctAnswerIndex: number,
  explanation: string
): Question => ({
  id,
  category,
  difficulty,
  questionText,
  options,
  correctAnswerIndex,
  explanation,
  timeLimit: 30,
  createdAt: Timestamp.now()
});

export const QUESTIONS_DATA: Question[] = [
  // --- LOGIC ---
  createQuestion('l1', 'logic', 'medium', 'If a doctor gives you 3 pills and tells you to take one every half hour, how long would it take before all the pills had been taken?', ['1 hour', '1.5 hours', '2 hours', '3 hours'], 0, 'You take the 1st pill immediately, the 2nd after 30 mins, and the 3rd after 60 mins (1 hour).'),
  createQuestion('l2', 'logic', 'medium', 'What comes next in the sequence: 2, 4, 8, 16, ...?', ['24', '32', '20', '18'], 1, 'The sequence doubles each time.'),
  createQuestion('l3', 'logic', 'medium', 'Mary\'s father has 5 daughters: Nana, Nene, Nini, Nono. What is the name of the fifth daughter?', ['Nunu', 'Nina', 'Mary', 'Nana'], 2, 'The question states it is Mary\'s father.'),
  createQuestion('l4', 'logic', 'hard', 'You are running in a race. You overtake the second person. What position are you in?', ['First', 'Second', 'Third', 'Last'], 1, 'If you pass the person in 2nd, you take their place as 2nd.'),
  createQuestion('l5', 'logic', 'hard', 'Which word does not belong: Apple, Orange, Banana, Tomato?', ['Apple', 'Orange', 'Banana', 'Tomato'], 3, 'Tomato is scientifically a fruit but culinarily treated as a vegetable, or simply because it grows on a vine while others (mostly) grow on trees (though bananas are herbs). Common riddle answer often varies, but usually Tomato is the odd one out in context.'),

  // --- GENERAL KNOWLEDGE ---
  createQuestion('g1', 'general_knowledge', 'medium', 'Which planet is known as the Red Planet?', ['Venus', 'Mars', 'Jupiter', 'Saturn'], 1, 'Mars appears red due to iron oxide on its surface.'),
  createQuestion('g2', 'general_knowledge', 'medium', 'Who painted the Mona Lisa?', ['Vincent van Gogh', 'Pablo Picasso', 'Leonardo da Vinci', 'Claude Monet'], 2, 'Painted by Leonardo da Vinci in the 16th century.'),
  createQuestion('g3', 'general_knowledge', 'hard', 'What is the chemical symbol for Gold?', ['Au', 'Ag', 'Fe', 'Hg'], 0, 'Au comes from the Latin word Aurum.'),
  createQuestion('g4', 'general_knowledge', 'medium', 'Which is the largest ocean on Earth?', ['Atlantic', 'Indian', 'Arctic', 'Pacific'], 3, 'The Pacific Ocean is the largest and deepest.'),
  createQuestion('g5', 'general_knowledge', 'easy', 'How many continents are there?', ['5', '6', '7', '8'], 2, 'Asia, Africa, North America, South America, Antarctica, Europe, and Australia.'),

  // --- CREATIVITY ---
  createQuestion('c1', 'creativity', 'medium', 'Which of these is a creative use for a paperclip (other than holding paper)?', ['Eating soup', 'Picking a lock', 'Driving a car', 'Building a house'], 1, 'Picking a lock is a classic creative/improvisational use.'),
  createQuestion('c2', 'creativity', 'medium', 'What is lateral thinking?', ['Thinking sideways', 'Solving problems indirectly and creatively', 'Logical step-by-step thinking', 'Thinking about ladders'], 1, 'Lateral thinking involves solving problems through an indirect and creative approach.'),
  createQuestion('c3', 'creativity', 'hard', 'Connect these words: Apple, Tree, Snake.', ['Garden of Eden', 'Jungle Book', 'Harry Potter', 'Biology'], 0, 'All are associated with the biblical story of the Garden of Eden.'),
  createQuestion('c4', 'creativity', 'medium', 'Which requires the most divergent thinking?', ['2 + 2 = ?', 'Name as many uses for a brick as you can', 'Who is the president?', 'What is the capital of France?'], 1, 'Divergent thinking is about generating multiple solutions.'),
  createQuestion('c5', 'creativity', 'easy', 'Finish the phrase creatively: "Life is like a box of..."', ['Chocolates', 'Rocks', 'Tools', 'Frogs'], 0, 'Famous quote from Forrest Gump, though creative answers are endless.'),

  // --- BRIGHT IDEAS ---
  createQuestion('b1', 'bright_ideas', 'medium', 'What is the best way to start a brainstorming session?', ['Criticize all ideas immediately', 'Encourage wild ideas and defer judgment', 'Only allow the boss to speak', 'Write nothing down'], 1, 'Deferring judgment encourages creativity.'),
  createQuestion('b2', 'bright_ideas', 'medium', 'Which company is famous for its "20% time" innovation policy?', ['Apple', 'Microsoft', 'Google', 'Amazon'], 2, 'Google famously allowed employees to spend 20% of their time on side projects.'),
  createQuestion('b3', 'bright_ideas', 'hard', 'What is an "MVP" in startup terms?', ['Most Valuable Player', 'Minimum Viable Product', 'Maximum Velocity Project', 'Main Virtual Platform'], 1, 'A product with just enough features to satisfy early customers.'),
  createQuestion('b4', 'bright_ideas', 'medium', 'Which is NOT a stage of Design Thinking?', ['Empathize', 'Define', 'Ideate', 'Complain'], 3, 'Complain is not a stage. The stages are Empathize, Define, Ideate, Prototype, Test.'),
  createQuestion('b5', 'bright_ideas', 'easy', 'Where do "Bright Ideas" typically come from?', ['Thin air', 'Connecting existing ideas in new ways', 'Magic', 'Buying them'], 1, 'Innovation is often about connection.'),
];
