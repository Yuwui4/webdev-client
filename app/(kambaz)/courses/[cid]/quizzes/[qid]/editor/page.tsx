"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { emptyQuiz, type Quiz, type QuizQuestion } from "../../../../../store/quizzesStore";
import * as client from "../../../../client";
import MultipleChoice from "./MultipleChoice";
import TrueOrFalse from "./TrueOrFalse";
import FillBlank from "./FillBlank";

export default function QuizEditor() {
  const { cid, qid } = useParams();
  const router = useRouter();
  const courseId = String(cid);
  const quizId = String(qid);
  const [quiz, setQuiz] = useState<Quiz>(emptyQuiz);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [activeTab, setActiveTab] = useState("DETAILS");
  const [editingQuestion, setEditingQuestion] = useState<QuizQuestion | null>(null);

  const load = async () => {
    const quizzes = await client.findQuizzesForCourse(courseId);
    const found = quizzes.find((q: Quiz) => q._id === quizId);
    if (found) { setQuiz(found); setQuestions(found.questions || []); }
  };
  useEffect(() => {
    load();
  }, [courseId, quizId]);

  const updateField = (field: keyof Quiz, value: string | number | boolean) => {
    setQuiz((previous) => ({ ...previous, [field]: value }));
  };

  // total points are calculated from all the questions
  const totalPoints = questions.reduce( (total, question) => total + Number(question.points || 0), 0 );

  // create a question! default multiple choice :)
  const addQuestion = () => {
    const newQuestion: QuizQuestion = {
      _id: crypto.randomUUID(),
      title: "New Question",
      questionType: "MULTIPLE_CHOICE",
      points: 1,
      question: "",
      choices: [
        { text: "", isCorrect: true },
      ],
      correctAnswer: true,
      acceptableAnswers: [""]
    };

    // new questions open in edit mode
    setEditingQuestion(newQuestion);
  };

  // save the question into the question list
  const saveQuestion = () => {
    if (!editingQuestion) return;
    
    const exists = questions.some(
      (question) => question._id === editingQuestion._id
    );
    
    if (exists) {
      setQuestions((previous) => previous.map((question) => question._id === editingQuestion._id ? editingQuestion : question));
    } else {
      setQuestions((previous) => [...previous, editingQuestion]);
    }
    setEditingQuestion(null);
  };

  // cancel just closes the editor without saving the draft
  const cancelQuestion = () => {
    setEditingQuestion(null);
  };

  // save the quiz and its questions to MongoDB
  const saveQuiz = async (publish: boolean) => {
    const updates = {
      ...quiz,
      questions,
      points: totalPoints,
      questionCount: questions.length,
      published: publish ? true : quiz.published
    };

    await client.updateQuiz(updates);

    if (publish) {
      router.push(`/courses/${courseId}/quizzes`);
    } else {
      router.push(`/courses/${courseId}/quizzes/${quizId}`);
    }
  };

  // assignment editor my goat...thank you past me
  const inputFormat =
    "w-full border rounded-sm border-gray-400 bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow-sm";
  const labelFormat =
    "text-me font-medium text-gray-800 text-right w-40 shrink-0";
  const basicRowFormat =
    "flex items-center gap-2 flex-grow";

  // didn't include points or like published or not causae not specified
  return (
    <div className="p-6">
      <div className="mb-6 flex gap-6 border-b">
        <button
          type="button"
          onClick={() => setActiveTab("DETAILS")}
          className={
            "border-b-2 px-4 py-2 " +
            (activeTab === "DETAILS" ? "border-gray-600 font-semibold" : "border-transparent text-neutral-600 bg-transparent")
          }
        >
          Details
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("QUESTIONS")}
          className={
            "border-b-2 px-4 py-2 " +
            (activeTab === "QUESTIONS" ? "border-gray-600 font-semibold" : "border-transparent text-neutral-600 bg-transparent")
          }
        >
          Questions
        </button>
      </div>

      {activeTab === "DETAILS" ? (
        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
            saveQuiz(false);
          }}
        >
          {/* ------------------------------------------------------- Quiz Name */}

          <div className="space-y-2">
            <label htmlFor="wd-quiz-title" className="font-medium text-gray-800">
              Quiz Name
            </label>

            <input
              id="wd-quiz-title"
              value={quiz.title}
              onChange={(e) => updateField("title", e.target.value)}
              className={inputFormat}
            />
          </div>

          {/* ------------------------------------------------------- Describe */}

          <div className="space-y-2">
            <label htmlFor="wd-quiz-description" className="font-medium text-gray-800">
              Quiz Instructions
            </label>

            <textarea
              id="wd-quiz-description"
              rows={5}
              value={quiz.description}
              onChange={(e) => updateField("description", e.target.value)}
              className={inputFormat}
            />
          </div>

          {/* ------------------------------------------------------- Quiz Type */}

          <div className={basicRowFormat}>
            <label htmlFor="wd-quiz-type" className={labelFormat}>
              Quiz Type
            </label>

            <select
              id="wd-quiz-type"
              value={quiz.quizType}
              onChange={(e) => updateField("quizType", e.target.value)}
              className={inputFormat}
            >
              <option value="GRADED_QUIZ">Graded Quiz</option>
              <option value="PRACTICE_QUIZ">Practice Quiz</option>
              <option value="GRADED_SURVEY">Graded Survey</option>
              <option value="UNGRADED_SURVEY">Ungraded Survey</option>
            </select>
          </div>

          {/* ------------------------------------------------------- Points */}

          <div className={basicRowFormat}>
            <label className={labelFormat}>Points</label>

            <input
              type="number"
              value={totalPoints}
              readOnly
              className={inputFormat}
              title="Points are calculated from quiz questions"
            />
          </div>

          {/* ------------------------------------------------------- Assignment Groupe */}

          <div className={basicRowFormat}>
            <label htmlFor="wd-assignment-group" className={labelFormat}>
              Assignment Group
            </label>

            <select
              id="wd-assignment-group"
              value={quiz.assignmentGroup}
              onChange={(e) => updateField("assignmentGroup", e.target.value)}
              className={inputFormat}
            >
              <option value="QUIZZES">Quizzes</option>
              <option value="EXAMS">Exams</option>
              <option value="ASSIGNMENTS">Assignments</option>
              <option value="PROJECT">Project</option>
            </select>
          </div>

          {/* ------------------------------------------------------- Answer shuffler */}

          <div className={basicRowFormat}>
            <label htmlFor="wd-shuffle-answers" className={labelFormat}>
              Shuffle Answers
            </label>

            <input
              id="wd-shuffle-answers"
              type="checkbox"
              checked={quiz.shuffleAnswers}
              onChange={(e) => updateField("shuffleAnswers", e.target.checked)}
              className="h-4 w-4"
            />
          </div>

          {/* ------------------------------------------------------- Timey timey limit */}

          <div className={basicRowFormat}>
            <label htmlFor="wd-time-limit" className={labelFormat}>
              Time Limit (Minutes)
            </label>

            <input
              id="wd-time-limit"
              type="number"
              min="1"
              value={quiz.timeLimit}
              onChange={(e) => updateField("timeLimit", Number(e.target.value))}
              className={inputFormat}
            />
          </div>

          {/* ------------------------------------------------------- Multi attempt or no */}

          <div className={basicRowFormat}>
            <label htmlFor="wd-multiple-attempts" className={labelFormat}>
              Allow Multiple Attempts
            </label>

            <input
              id="wd-multiple-attempts"
              type="checkbox"
              checked={quiz.multipleAttempts}
              onChange={(e) => updateField("multipleAttempts", e.target.checked)}
              className="h-4 w-4"
            />
          </div>

          {/* ------------------------------------------------------- How many times */}

          {quiz.multipleAttempts && (
            <div className={basicRowFormat}>
              <label htmlFor="wd-how-many-attempts" className={labelFormat}>
                How Many Attempts
              </label>

              <input
                id="wd-how-many-attempts"
                type="number"
                min="1"
                value={quiz.howManyAttempts}
                onChange={(e) =>
                  updateField("howManyAttempts", Number(e.target.value))
                }
                className={inputFormat}
              />
            </div>
          )}

          {/* ------------------------------------------------------- Show or No Show Correct */}

          <div className={basicRowFormat}>
            <label htmlFor="wd-show-correct-answers" className={labelFormat}>
              Show Correct Answers
            </label>

            <input
              id="wd-show-correct-answers"
              type="checkbox"
              checked={quiz.showCorrectAnswers}
              onChange={(e) =>
                updateField("showCorrectAnswers", e.target.checked)
              }
              className="h-4 w-4"
            />
          </div>

          {/* ------------------------------------------------------- im losing it --- acess code */}

          <div className={basicRowFormat}>
            <label htmlFor="wd-access-code" className={labelFormat}>
              Access Code
            </label>

            <input
              id="wd-access-code"
              value={quiz.accessCode}
              onChange={(e) => updateField("accessCode", e.target.value)}
              className={inputFormat}
            />
          </div>

          {/* ------------------------------------------------------- One Q at time */}

          <div className={basicRowFormat}>
            <label htmlFor="wd-one-question" className={labelFormat}>
              One Question at a Time
            </label>

            <input
              id="wd-one-question"
              type="checkbox"
              checked={quiz.oneQuestionAtATime}
              onChange={(e) =>
                updateField("oneQuestionAtATime", e.target.checked)
              }
              className="h-4 w-4"
            />
          </div>

          {/* ------------------------------------------------------- Webcam */}

          <div className={basicRowFormat}>
            <label htmlFor="wd-webcam" className={labelFormat}>
              Webcam Required
            </label>

            <input
              id="wd-webcam"
              type="checkbox"
              checked={quiz.webcamRequired}
              onChange={(e) => updateField("webcamRequired", e.target.checked)}
              className="h-4 w-4"
            />
          </div>

          {/* ------------------------------------------------------- Question locked */}

          <div className={basicRowFormat}>
            <label htmlFor="wd-lock-questions" className={labelFormat}>
              Lock Questions After Answering
            </label>

            <input
              id="wd-lock-questions"
              type="checkbox"
              checked={quiz.lockQuestionsAfterAnswering}
              onChange={(e) =>
                updateField("lockQuestionsAfterAnswering", e.target.checked)
              }
              className="h-4 w-4"
            />
          </div>

          {/* ------------------------------------------------------- Due date */}

          <div className={basicRowFormat}>
            <label htmlFor="wd-quiz-due" className={labelFormat}>
              Due
            </label>

            <input
              id="wd-quiz-due"
              type="date"
              value={quiz.due}
              onChange={(e) => updateField("due", e.target.value)}
              className={inputFormat}
            />
          </div>

          {/* ------------------------------------------------------- Avaiable */}

          <div className={basicRowFormat}>
            <label htmlFor="wd-quiz-available" className={labelFormat}>
              Available From
            </label>

            <input
              id="wd-quiz-available"
              type="date"
              value={quiz.available}
              onChange={(e) => updateField("available", e.target.value)}
              className={inputFormat}
            />
          </div>

          {/* ------------------------------------------------------- Untilly */}

          <div className={basicRowFormat}>
            <label htmlFor="wd-quiz-until" className={labelFormat}>
              Until
            </label>

            <input
              id="wd-quiz-until"
              type="date"
              value={quiz.availableUntil}
              onChange={(e) => updateField("availableUntil", e.target.value)}
              className={inputFormat}
            />
          </div>

          {/* ending buttons */}

          <div className="flex justify-end gap-3 border-t border-gray-200 pt-4">
            <Link
              href={`/courses/${courseId}/quizzes`}
              className="no-underline rounded-sm bg-gray-100 border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="no-underline rounded-sm bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
            >
              Save
            </button>

            <button
              type="button"
              onClick={() => saveQuiz(true)}
              className="no-underline rounded-sm bg-green-700 px-4 py-2 text-sm font-medium text-white hover:bg-green-800"
            >
              Save and Publish
            </button>
          </div>
        </form>
      ) : (
        <div>
          <div className="mb-6 flex items-center justify-end text-lg text-gray-700">
            Points <span className="ml-4 font-semibold">{totalPoints}</span>
          </div>

          {editingQuestion ? (
            <>
              {editingQuestion.questionType === "MULTIPLE_CHOICE" && (
                <MultipleChoice
                  question={editingQuestion}
                  onChange={setEditingQuestion}
                  onCancel={cancelQuestion}
                  onSave={saveQuestion}
                />
              )}

              {editingQuestion.questionType === "TRUE_FALSE" && (
                <TrueOrFalse
                  question={editingQuestion}
                  onChange={setEditingQuestion}
                  onCancel={cancelQuestion}
                  onSave={saveQuestion}
                />
              )}

              {editingQuestion.questionType === "FILL_IN_BLANK" && (
                <FillBlank
                  question={editingQuestion}
                  onChange={setEditingQuestion}
                  onCancel={cancelQuestion}
                  onSave={saveQuestion}
                />
              )}
            </>
          ) : (
            <>
              <div className="mb-6 flex justify-center">
                <button
                  type="button"
                  onClick={addQuestion}
                  className="rounded-sm border border-gray-300 bg-gray-100 px-6 py-3 text-lg text-gray-700 hover:bg-gray-200"
                >
                  + New Question
                </button>
              </div>

              <div className="space-y-3">
                {questions.map((question, index) => (
                  <div
                    key={question._id}
                    className="flex items-center justify-between rounded-sm border border-gray-300 bg-white p-4"
                  >
                    <div>
                      <div className="font-semibold text-gray-800">
                        Question {index + 1}: {question.title}
                      </div>
                      <div className="mt-1 text-sm text-gray-600">
                        {question.questionType.replaceAll("_", " ")} | {question.points} pts
                      </div>
                      <div className="mt-2 text-sm text-gray-700">
                        {question.question || "No question text yet"}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setEditingQuestion({ ...question })}
                      className="rounded-sm border border-gray-300 bg-gray-100 px-3 py-2 text-sm text-gray-700 hover:bg-gray-200"
                    >
                      Edit
                    </button>
                  </div>
                ))}

                {questions.length === 0 && (
                  <div className="p-6 text-center text-gray-600">
                    Click + New Question to add one.
                  </div>
                )}
              </div>
            </>
          )}

          {/* ending buttons */}
          <div className="mt-6 flex justify-end gap-3 border-t border-gray-200 pt-4">
            <Link
              href={`/courses/${courseId}/quizzes`}
              className="no-underline rounded-sm bg-gray-100 border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200"
            >
              Cancel
            </Link>

            <button
              type="button"
              onClick={() => saveQuiz(false)}
              className="no-underline rounded-sm bg-red-700 px-4 py-2 text-sm font-medium text-white hover:bg-red-800"
            >
              Save
            </button>
          </div>
        </div>
      )}
    </div>
  );
}