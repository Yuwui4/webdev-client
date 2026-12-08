"use client";

import { FaTrash } from "react-icons/fa";
import type { QuizQuestion } from "../../../../../store/quizzesStore";

export default function MultipleChoice({ question, onChange, onCancel, onSave }: {
  question: QuizQuestion;
  onChange: (question: QuizQuestion) => void;
  onCancel: () => void;
  onSave: () => void;
}) {
  const updateField = (field: keyof QuizQuestion, value: any) => { onChange({ ...question, [field]: value }); };

  const updateAnswer = (index: number, value: string) => {
    const answers = [...question.acceptableAnswers];
    answers[index] = value;
    updateField("acceptableAnswers", answers);
  };

  const addAnswer = () => {
    updateField("acceptableAnswers", [
      ...question.acceptableAnswers,
      "",
    ]);
  };

  const deleteAnswer = (index: number) => {
    updateField(
      "acceptableAnswers",
      question.acceptableAnswers.filter((_, i) => i !== index)
    );
  };

  return (
    <div className="rounded-sm border border-gray-400 bg-white">
      <div className="flex flex-wrap items-center gap-3 border-b border-gray-300 p-4">
        <input
          value={question.title}
          onChange={(e) => updateField("title", e.target.value)}
          placeholder="Question title"
          className="w-60 rounded-sm border border-gray-400 px-3 py-2 text-sm"
        />

        <select
          value={question.questionType}
          onChange={(e) => updateField("questionType", e.target.value as QuizQuestion["questionType"])}
          className="w-60 rounded-sm border border-gray-400 bg-white px-3 py-2 text-sm"
        >
          <option value="MULTIPLE_CHOICE">Multiple Choice</option>
          <option value="TRUE_FALSE">True / False</option>
          <option value="FILL_IN_BLANK">Fill In the Blank</option>
        </select>

        <label className="ml-auto font-semibold text-gray-700">
          pts:
          <input
            type="number"
            min="0"
            value={question.points}
            onChange={(e) => updateField("points", Number(e.target.value))}
            className="ml-2 w-20 rounded-sm border border-gray-400 px-3 py-2 font-normal"
          />
        </label>
      </div>

      <div className="space-y-4 p-4">
        <p className="text-sm text-gray-700">
          Enter your question text, then define all possible correct answers for the blank.
        </p>

        <label className="block font-semibold text-gray-800">
          Question:
        </label>

        <textarea
          rows={4}
          value={question.question}
          onChange={(e) => updateField("question", e.target.value)}
          className="w-full rounded-sm border border-gray-400 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm"
        />

        <label className="block font-semibold text-gray-800">
          Answers:
        </label>

        {question.acceptableAnswers.map((answer, index) => (
          <div key={index} className="flex items-center gap-3">
            <span className="w-36 text-sm text-gray-700">
              Possible Answer:
            </span>

            <input
              value={answer}
              onChange={(e) => updateAnswer(index, e.target.value)}
              className="flex-1 rounded-sm border border-gray-400 px-3 py-2 text-sm"
            />

            <button
              type="button"
              onClick={() => deleteAnswer(index)}
              className="hover:text-gray-400 no-underline bg-transparent border-transparent"
            >
              <FaTrash />
            </button>
          </div>
        ))}

        <div className="flex justify-end">
          <button
            type="button"
            onClick={addAnswer}
            className="bg-transparent border-transparent text-red-800 hover:underline"
          >
            + Add Another Answer
          </button>
        </div>
      </div>

      <div className="flex gap-2 border-t border-gray-300 p-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-sm border border-gray-300 bg-gray-100 px-4 py-2 text-sm text-gray-700 hover:bg-gray-200"
        >
          Cancel
        </button>

        <button
          type="button"
          onClick={onSave}
          className="rounded-sm bg-red-700 px-4 py-2 text-sm text-white hover:bg-red-800"
        >
          Update Question
        </button>
      </div>
    </div>
  );
}