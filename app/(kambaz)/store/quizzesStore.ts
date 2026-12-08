"use client";

import { create } from "zustand";
import quizzesJson from "../database/quizzes.json";

export type QuizQuestion = {
  _id: string;
  title: string;
  questionType: "MULTIPLE_CHOICE" | "TRUE_FALSE" | "FILL_IN_BLANK";
  points: number;
  question: string;
  choices: {
    text: string;
    isCorrect: boolean;
  }[];
  correctAnswer: boolean;
  acceptableAnswers: string[];
};

export type Quiz = {
  _id: string;
  title: string;
  course: string;
  description: string;
  quizType: string;
  points: number;
  questionCount: number;
  assignmentGroup: string;
  shuffleAnswers: boolean;
  timeLimit: number;
  multipleAttempts: boolean;
  howManyAttempts: number;
  showCorrectAnswers: boolean;
  accessCode: string;
  oneQuestionAtATime: boolean;
  webcamRequired: boolean;
  lockQuestionsAfterAnswering: boolean;
  due: string;
  available: string;
  availableUntil: string;
  published: boolean;
  questions: QuizQuestion[];
};

export const emptyQuiz: Quiz = {
  _id: "0",
  title: "Unnamed Quiz",
  course: "",
  description: "",
  quizType: "GRADED_QUIZ",
  points: 0,
  questionCount: 0,
  assignmentGroup: "QUIZZES",
  shuffleAnswers: true,
  timeLimit: 20,
  multipleAttempts: false,
  howManyAttempts: 1,
  showCorrectAnswers: false,
  accessCode: "",
  oneQuestionAtATime: true,
  webcamRequired: false,
  lockQuestionsAfterAnswering: false,
  due: "",
  available: "",
  availableUntil: "",
  published: false,
  questions: [],
};

type QuizzesStore = {
  quizzes: Quiz[];
  addQuiz: (quiz: Quiz) => void;
  deleteQuiz: (quizId: string) => void;
  updateQuiz: (quiz: Quiz) => void;
  setQuizzes: (quizzes: Quiz[]) => void;
};

// quizzesjson is empty btw
// basically entirely referenced from assignmentStore.ts
export const useQuizzesStore = create<QuizzesStore>((set) => ({
  quizzes: quizzesJson,

  addQuiz: (quiz) =>
    set((state) => ({
      quizzes: [...state.quizzes, quiz],
    })),

  deleteQuiz: (quizId) =>
    set((state) => ({
      quizzes: state.quizzes.filter((quiz) => quiz._id !== quizId),
    })),

  updateQuiz: (quiz) =>
    set((state) => ({
      quizzes: state.quizzes.map((q) => q._id === quiz._id ? quiz : q),
    })),

  setQuizzes: (quizzes) => set({ quizzes }),
}));