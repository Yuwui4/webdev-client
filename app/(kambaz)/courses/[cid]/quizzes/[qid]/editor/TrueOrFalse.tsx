"use client";

import type { QuizQuestion } from "../../../../../store/quizzesStore";

export default function MultipleChoice({ question, onChange, onCancel, onSave }: {
  question: QuizQuestion;
  onChange: (question: QuizQuestion) => void;
  onCancel: () => void;
  onSave: () => void;
}) {
  const updateField = (field: keyof QuizQuestion, value: any) => { onChange({ ...question, [field]: value, }); };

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
          Enter your question, then select whether the correct answer is true or false.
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
          Answer:
        </label>

        <div className="flex gap-6">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={question.correctAnswer === true}
              onChange={() => updateField("correctAnswer", true)}
            />
            True
          </label>

          <label className="flex items-center gap-2">
            <input
              type="radio"
              checked={question.correctAnswer === false}
              onChange={() => updateField("correctAnswer", false)}
            />
            False
          </label>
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