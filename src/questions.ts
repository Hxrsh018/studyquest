
export type Question = {
  id: number;
  grade: string;
  subject: "Maths" | "Science" | "English";
  question: string;
  options: string[];
  answer: string;
  explanation: string;
};

export const questions: Question[] = [
  {
    id: 1,
    grade: "6-8",
    subject: "Maths",
    question: "What is 12 × 8?",
    options: ["86", "96", "108", "88"],
    answer: "96",
    explanation: "12 multiplied by 8 equals 96.",
  },
  {
    id: 2,
    grade: "6-8",
    subject: "Science",
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Mars", "Saturn"],
    answer: "Mars",
    explanation: "Mars appears reddish because of iron oxide on its surface.",
  },
  {
    id: 3,
    grade: "6-8",
    subject: "English",
    question: "Which word is a noun?",
    options: ["Quickly", "Beautiful", "Happiness", "Run"],
    answer: "Happiness",
    explanation: "Happiness is a noun because it names a feeling or state.",
  },
  {
    id: 4,
    grade: "6-8",
    subject: "Maths",
    question: "What is the square of 9?",
    options: ["18", "72", "81", "99"],
    answer: "81",
    explanation: "9 × 9 = 81.",
  },
  {
    id: 5,
    grade: "6-8",
    subject: "Science",
    question: "What is the chemical formula of water?",
    options: ["CO2", "H2O", "O2", "NaCl"],
    answer: "H2O",
    explanation: "A water molecule contains two hydrogen atoms and one oxygen atom.",
  },
  {
    id: 6,
    grade: "6-8",
    subject: "English",
    question: "What is the opposite of 'ancient'?",
    options: ["Old", "Modern", "Historic", "Past"],
    answer: "Modern",
    explanation: "Modern means relating to the present or recent times.",
  },
  {
    id: 7,
    grade: "9-12",
    subject: "Maths",
    question: "What is the value of 5² + 3²?",
    options: ["25", "34", "64", "16"],
    answer: "34",
    explanation: "5² = 25 and 3² = 9. Their sum is 34.",
  },
  {
    id: 8,
    grade: "9-12",
    subject: "Science",
    question: "What is the SI unit of electric current?",
    options: ["Volt", "Ohm", "Ampere", "Watt"],
    answer: "Ampere",
    explanation: "Electric current is measured in amperes (A).",
  },
  {
    id: 9,
    grade: "9-12",
    subject: "English",
    question: "Which of these is a synonym of 'abundant'?",
    options: ["Rare", "Plentiful", "Empty", "Limited"],
    answer: "Plentiful",
    explanation: "Abundant means existing in large quantities.",
  },
  {
    id: 10,
    grade: "9-12",
    subject: "Maths",
    question: "What is the derivative of x²?",
    options: ["x", "2x", "x³", "2"],
    answer: "2x",
    explanation: "Using the power rule, the derivative of x² is 2x.",
  },
  {
    id: 11,
    grade: "9-12",
    subject: "Science",
    question: "Which part of a cell contains most of its genetic material?",
    options: ["Ribosome", "Nucleus", "Cell membrane", "Cytoplasm"],
    answer: "Nucleus",
    explanation: "In typical eukaryotic cells, most DNA is stored in the nucleus.",
  },
  {
    id: 12,
    grade: "9-12",
    subject: "English",
    question: "Which sentence is in the passive voice?",
    options: [
      "Riya wrote the letter.",
      "The letter was written by Riya.",
      "Riya is writing a letter.",
      "Riya writes letters.",
    ],
    answer: "The letter was written by Riya.",
    explanation: "In passive voice, the subject receives the action.",
  },
];
