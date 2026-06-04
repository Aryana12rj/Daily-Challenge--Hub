import { Challenge } from '../types/challenge';

export const challenges: Challenge[] = [
  // Kids Challenges
  {
    id: 1,
    category: 'kids',
    title: 'Draw Your Favorite Animal',
    description: 'Grab a paper and pencil. You have exactly 2 minutes to draw your favorite animal. Don\'t overthink it — just have fun!',
    duration: '2 min',
    icon: '🎨'
  },
  {
    id: 2,
    category: 'kids',
    title: 'Make Someone Smile',
    description: 'Tell a joke to a family member or friend. If you don\'t know one, make up a silly one!',
    duration: '1 min',
    icon: '😄'
  },
  {
    id: 3,
    category: 'kids',
    title: 'Build a Tower',
    description: 'Use blocks, books, or anything stackable. Build the tallest tower you can in 3 minutes!',
    duration: '3 min',
    icon: '🏗️'
  },
  {
    id: 4,
    category: 'kids',
    title: 'Dance Party',
    description: 'Put on your favorite song and dance like nobody\'s watching for the entire song!',
    duration: '3 min',
    icon: '💃'
  },
  {
    id: 5,
    category: 'kids',
    title: 'Nature Detective',
    description: 'Look out the window and find 3 different types of birds, bugs, or plants. Draw what you see!',
    duration: '5 min',
    icon: '🔍'
  },
  
  // Students Challenges
  {
    id: 6,
    category: 'students',
    title: 'Learn Something New',
    description: 'Summarize one new fact you learned today. Write it down in your own words to remember it better.',
    duration: '3 min',
    icon: '📚'
  },
  {
    id: 7,
    category: 'students',
    title: 'Quick Brain Teaser',
    description: 'Solve this: If you have 3 apples and take away 2, how many do you have? (Answer: 2, because you took them!)',
    duration: '1 min',
    icon: '🧠'
  },
  {
    id: 8,
    category: 'students',
    title: 'Vocabulary Boost',
    description: 'Look up a word you don\'t know. Use it in a sentence and try to remember it for tomorrow.',
    duration: '2 min',
    icon: '📖'
  },
  {
    id: 9,
    category: 'students',
    title: 'Study Break Stretch',
    description: 'Stand up, reach for the sky, touch your toes, and roll your shoulders. Repeat 5 times!',
    duration: '2 min',
    icon: '🤸'
  },
  {
    id: 10,
    category: 'students',
    title: 'Memory Game',
    description: 'Look around the room for 10 seconds. Close your eyes and name 5 things you saw.',
    duration: '2 min',
    icon: '🎯'
  },
  
  // Adults Challenges
  {
    id: 11,
    category: 'adults',
    title: 'Coffee Break Squats',
    description: 'Do 10 squats before your next coffee or beverage. Your future self will thank you!',
    duration: '1 min',
    icon: '☕'
  },
  {
    id: 12,
    category: 'adults',
    title: 'Gratitude Moment',
    description: 'Write down 3 things you\'re grateful for right now. Big or small — everything counts.',
    duration: '2 min',
    icon: '🙏'
  },
  {
    id: 13,
    category: 'adults',
    title: 'Deep Breathing',
    description: 'Take 5 deep breaths. Inhale for 4 seconds, hold for 4, exhale for 6. Feel the calm.',
    duration: '1 min',
    icon: '🌬️'
  },
  {
    id: 14,
    category: 'adults',
    title: 'Hydration Check',
    description: 'Drink a full glass of water right now. Staying hydrated boosts energy and focus!',
    duration: '1 min',
    icon: '💧'
  },
  {
    id: 15,
    category: 'adults',
    title: 'Quick Walk',
    description: 'Take a 5-minute walk outside. Notice the sky, trees, and air. Reset your mind.',
    duration: '5 min',
    icon: '🚶'
  },
  {
    id: 16,
    category: 'adults',
    title: 'Phone Detox',
    description: 'Put your phone in another room for 15 minutes. Enjoy the mental clarity.',
    duration: '15 min',
    icon: '📵'
  },
  
  // Professionals Challenges
  {
    id: 17,
    category: 'professionals',
    title: 'One Task Focus',
    description: 'Write down one task you\'ll finish in the next hour. Then do it. Nothing else matters right now.',
    duration: '1 min',
    icon: '✅'
  },
  {
    id: 18,
    category: 'professionals',
    title: 'Inbox Zero Sprint',
    description: 'Clear 5 emails from your inbox. Archive, delete, or respond — just clear them.',
    duration: '5 min',
    icon: '📧'
  },
  {
    id: 19,
    category: 'professionals',
    title: 'Network Connection',
    description: 'Send a quick message to a colleague or connection. A simple "thinking of you" goes a long way.',
    duration: '2 min',
    icon: '🤝'
  },
  {
    id: 20,
    category: 'professionals',
    title: 'Desk Organization',
    description: 'Clear your desk surface. A clean workspace leads to a clear mind.',
    duration: '3 min',
    icon: '🗂️'
  },
  {
    id: 21,
    category: 'professionals',
    title: 'Stand Up Meeting',
    description: 'Take your next meeting standing up, or suggest a walking meeting if possible.',
    duration: '5 min',
    icon: '🧍'
  },
  {
    id: 22,
    category: 'professionals',
    title: 'Goal Review',
    description: 'Review your top 3 goals for this week. Are you on track? Adjust if needed.',
    duration: '3 min',
    icon: '🎯'
  },
  {
    id: 23,
    category: 'professionals',
    title: 'Power Nap Prep',
    description: 'Set a timer for 20 minutes and close your eyes. Even 5 minutes of rest boosts productivity.',
    duration: '20 min',
    icon: '😴'
  },
  {
    id: 24,
    category: 'professionals',
    title: 'Skill Sharpening',
    description: 'Read one article related to your field. Stay curious and keep learning.',
    duration: '5 min',
    icon: '⚡'
  }
];

export const categoryColors = {
  kids: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-300', accent: 'bg-amber-500' },
  students: { bg: 'bg-sky-100', text: 'text-sky-700', border: 'border-sky-300', accent: 'bg-sky-500' },
  adults: { bg: 'bg-emerald-100', text: 'text-emerald-700', border: 'border-emerald-300', accent: 'bg-emerald-500' },
  professionals: { bg: 'bg-violet-100', text: 'text-violet-700', border: 'border-violet-300', accent: 'bg-violet-500' }
};

export const categoryLabels = {
  kids: 'Kids',
  students: 'Students',
  adults: 'Adults',
  professionals: 'Professionals'
};