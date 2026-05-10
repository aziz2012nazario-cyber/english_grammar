export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number; // index of correct option (0-based)
}

export interface QuizLevel {
  id: string;
  name: string;
  nameUz: string;
  difficulty: 'easy' | 'normal' | 'hard';
  reward: number; // FC Points
  stars: number;
  questions: QuizQuestion[];
}

export const QUIZ_LEVELS: QuizLevel[] = [
  {
    id: 'easy',
    name: 'Easy',
    nameUz: '1-BOSQICH — OSON',
    difficulty: 'easy',
    reward: 2,
    stars: 1,
    questions: [
      {
        id: 1,
        question: 'I ___ a student.',
        options: ['am', 'is', 'are'],
        correctAnswer: 0,
      },
      {
        id: 2,
        question: 'She ___ happy.',
        options: ['am', 'is', 'are'],
        correctAnswer: 1,
      },
      {
        id: 3,
        question: 'They ___ friends.',
        options: ['is', 'are', 'am'],
        correctAnswer: 1,
      },
      {
        id: 4,
        question: '___ you like football?',
        options: ['Do', 'Does', 'Is'],
        correctAnswer: 0,
      },
      {
        id: 5,
        question: 'He ___ to school every day.',
        options: ['go', 'goes', 'going'],
        correctAnswer: 1,
      },
      {
        id: 6,
        question: 'We ___ TV now.',
        options: ['watch', 'watching', 'are watching'],
        correctAnswer: 2,
      },
      {
        id: 7,
        question: 'My brother ___ playing games.',
        options: ['is', 'are', 'am'],
        correctAnswer: 0,
      },
      {
        id: 8,
        question: 'I ___ apples.',
        options: ['likes', 'like', 'liking'],
        correctAnswer: 1,
      },
      {
        id: 9,
        question: '___ she your sister?',
        options: ['Are', 'Is', 'Do'],
        correctAnswer: 1,
      },
      {
        id: 10,
        question: 'They ___ in Uzbekistan.',
        options: ['lives', 'live', 'living'],
        correctAnswer: 1,
      },
    ],
  },
  {
    id: 'normal',
    name: 'Normal',
    nameUz: '2-BOSQICH — ODDIY',
    difficulty: 'normal',
    reward: 3,
    stars: 2,
    questions: [
      {
        id: 11,
        question: 'I ___ my homework yesterday.',
        options: ['do', 'did', 'done'],
        correctAnswer: 1,
      },
      {
        id: 12,
        question: 'She ___ never been to London.',
        options: ['have', 'has', 'had'],
        correctAnswer: 1,
      },
      {
        id: 13,
        question: 'We ___ dinner when he arrived.',
        options: ['have', 'were having', 'are having'],
        correctAnswer: 1,
      },
      {
        id: 14,
        question: 'If it rains, we ___ at home.',
        options: ['stay', 'stayed', 'will stay'],
        correctAnswer: 2,
      },
      {
        id: 15,
        question: 'They ___ football since morning.',
        options: ['played', 'have been playing', 'play'],
        correctAnswer: 1,
      },
      {
        id: 16,
        question: 'He ___ English very well.',
        options: ['speak', 'speaks', 'speaking'],
        correctAnswer: 1,
      },
      {
        id: 17,
        question: 'I ___ to the market tomorrow.',
        options: ['go', 'went', 'will go'],
        correctAnswer: 2,
      },
      {
        id: 18,
        question: 'She ___ coffee every morning.',
        options: ['drink', 'drinks', 'drank'],
        correctAnswer: 1,
      },
      {
        id: 19,
        question: 'The book ___ by my teacher.',
        options: ['wrote', 'was written', 'writing'],
        correctAnswer: 1,
      },
      {
        id: 20,
        question: 'We ___ already finished the project.',
        options: ['have', 'has', 'had'],
        correctAnswer: 0,
      },
    ],
  },
  {
    id: 'hard',
    name: 'Hard',
    nameUz: '3-BOSQICH — QIYIN',
    difficulty: 'hard',
    reward: 5,
    stars: 3,
    questions: [
      {
        id: 21,
        question: 'If I ___ more time, I would learn Japanese.',
        options: ['have', 'had', 'will have'],
        correctAnswer: 1,
      },
      {
        id: 22,
        question: 'By next year, she ___ here for five years.',
        options: ['will work', 'will have worked', 'worked'],
        correctAnswer: 1,
      },
      {
        id: 23,
        question: 'Neither the students nor the teacher ___ ready.',
        options: ['are', 'were', 'is'],
        correctAnswer: 2,
      },
      {
        id: 24,
        question: 'Hardly ___ the movie started when the lights went out.',
        options: ['had', 'has', 'did'],
        correctAnswer: 0,
      },
      {
        id: 25,
        question: 'He acts as if he ___ everything.',
        options: ['know', 'knew', 'known'],
        correctAnswer: 1,
      },
      {
        id: 26,
        question: 'No sooner ___ home than it started raining.',
        options: ['I reached', 'had I reached', 'did I reached'],
        correctAnswer: 1,
      },
      {
        id: 27,
        question: 'The problem must ___ immediately.',
        options: ['solve', 'solved', 'be solved'],
        correctAnswer: 2,
      },
      {
        id: 28,
        question: 'Had they studied harder, they ___ the exam.',
        options: ['pass', 'would have passed', 'will pass'],
        correctAnswer: 1,
      },
      {
        id: 29,
        question: 'Scarcely ___ when the teacher entered.',
        options: ['had we sat down', 'we sat down', 'did we sit down'],
        correctAnswer: 0,
      },
      {
        id: 30,
        question: 'Not only ___ intelligent, but also hardworking.',
        options: ['she is', 'is she', 'she was'],
        correctAnswer: 1,
      },
    ],
  },
];
