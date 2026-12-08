"use client";

import Link from "next/link";
import { useParams, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useAccountContext } from "../../../../../account/AccountContext";
import { emptyQuiz, type Quiz, type QuizQuestion } from "../../../../../store/quizzesStore";
import * as client from "../../../../client";

export default function TakeQuiz() {
  const { cid, qid } = useParams();
  const searchParams = useSearchParams();

  const courseId = String(cid);
  const quizId = String(qid);
  const isPreview = searchParams.get("preview") === "true";

  const { currentUser } = useAccountContext();

  // cannot use empty quiz... ig it doesnt load fast enough???? and then just throws me an error cause
  const [quiz, setQuiz] = useState<Quiz | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastAttempt, setLastAttempt] = useState<any>(null);
  const [submitted, setSubmitted] = useState(false);

  const load = async () => {
    const quizzes = await client.findQuizzesForCourse(courseId);
    const found = quizzes.find((q: Quiz) => q._id === quizId);

    if (found) {
      setQuiz(found);

      // faculty previews should not load or save student attempts
      if (!isPreview && currentUser) {
        const attempt = await client.findMyQuizAttempt( quizId, currentUser._id );
        if (attempt) { setLastAttempt(attempt); setSubmitted(true); }
      }
    }
  };
  useEffect(() => {
    load();
  }, [courseId, quizId, isPreview, currentUser]);

  if (!quiz) return

  const questions = quiz.questions || [];

  // when no question, bug happen because points tried to be read but null objects
  if (questions.length === 0) {
    return (
      <div className="p-6">
        <h1 className="mb-4 text-3xl font-semibold text-gray-800">
          {quiz.title}
        </h1>

        <p>
          This quiz doesn't have any questions yet.
        </p>

        <Link href={`/courses/${courseId}/quizzes/${quizId}`} >
          Back to Quiz Details
        </Link>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const totalPoints = questions.reduce( (total, question) => total + Number(question.points || 0), 0 );

  const maxAttempts = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
  const attemptCount = lastAttempt?.attemptCount || 0;
  const canRetake = attemptCount < maxAttempts;

  // update the answer for a question
  const updateAnswer = (questionId: string, answer: string) => {
    setAnswers((previous) => ({ ...previous, [questionId]: answer }));
  };

  // check whether a student's answer is correct
  const checkAnswer = (question: QuizQuestion, answer: string) => {
    if (question.questionType === "MULTIPLE_CHOICE") {
      const correctChoice = question.choices.find((choice) => choice.isCorrect);
      return answer === (correctChoice?.text || "");
    }

    if (question.questionType === "TRUE_FALSE") { return answer === String(question.correctAnswer); }

    if (question.questionType === "FILL_IN_BLANK") {
      return question.acceptableAnswers.some(
        (correct) =>
          correct.trim().toLowerCase() === answer.trim().toLowerCase()
      );
    }

    return false;
  };

  // get the correct answer as text for the results screen
  const getCorrectAnswer = (question: QuizQuestion) => {
    if (question.questionType === "MULTIPLE_CHOICE") {
      return question.choices.find((choice) => choice.isCorrect)?.text || "";
    }

    if (question.questionType === "TRUE_FALSE") {
      return String(question.correctAnswer);
    }

    return question.acceptableAnswers.join(", ");
  };

  // submit quiz and calculate score in the frontend
  const submitQuiz = async () => {
    const attemptAnswers = questions.map((question) => {
      const answer = answers[question._id] || "";
      const isCorrect = checkAnswer(question, answer);
      return { questionId: question._id, answer, isCorrect, pointsEarned: isCorrect ? Number(question.points || 0) : 0 };
    });

    const score = attemptAnswers.reduce( (total, answer) => total + answer.pointsEarned, 0 );

    const newAttempt: {
      answers: typeof attemptAnswers;
      score: number;
      totalPoints: number;
      attemptCount?: number;
      submittedAt?: Date;
    } = { answers: attemptAnswers, score, totalPoints };
    
    // only save student attempts, not faculty previews!
    if (!isPreview && currentUser) {
      await client.saveQuizAttempt(quizId, { studentId: currentUser._id, ...newAttempt, });

      newAttempt["attemptCount"] = attemptCount + 1;
      newAttempt["submittedAt"] = new Date();
    }

    setLastAttempt(newAttempt);
    setSubmitted(true);
  };

  // start another attempt without changing the previous saved attempt
  const startAnotherAttempt = () => { setAnswers({}); setCurrentIndex(0); setSubmitted(false); };

  // show the saved attempt or the newly submitted results
  if (submitted && lastAttempt) {
    return (
      <div className="p-6">
        <h1 className="mb-2 text-3xl font-semibold text-gray-800">
          {quiz.title}
        </h1>

        {isPreview && (
          <div className="mb-5 rounded-sm bg-red-50 p-3 text-red-800">
            Preview of the published version of the quiz
          </div>
        )}

        <h2 className="mb-4 text-2xl font-semibold text-gray-800">
          Quiz Results
        </h2>

        <div className="mb-6 rounded-sm border border-gray-300 bg-white p-4">
          <div className="text-lg font-semibold">
            Score: {lastAttempt.score} / {lastAttempt.totalPoints}
          </div>

          {!isPreview && (
            <div className="mt-1 text-sm text-gray-600">
              Attempt {lastAttempt.attemptCount || attemptCount}
              {lastAttempt.submittedAt && (
                <> | Submitted {new Date(lastAttempt.submittedAt).toLocaleString()}</>
              )}
            </div>
          )}
        </div>

        <div className="space-y-4">
          {questions.map((question, index) => { const savedAnswer = lastAttempt.answers?.find( (answer: any) => answer.questionId === question._id );
            return (
              <div key={question._id} className="rounded-sm border border-gray-300 bg-white p-4" >
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-800">
                    Question {index + 1}
                  </h3>

                  <span className={ savedAnswer?.isCorrect ? "font-semibold text-green-700" : "font-semibold text-red-700" } >
                    {savedAnswer?.isCorrect ? "Correct" : "Incorrect"}
                  </span>
                </div>

                <p className="my-3 text-gray-700">
                  {question.question}
                </p>

                <div className="text-sm text-gray-700">
                  Your answer: {savedAnswer?.answer || "No answer"}
                </div>

                {!savedAnswer?.isCorrect && (
                  <div className="mt-2 text-sm text-green-700">
                    Correct answer: {getCorrectAnswer(question)}
                  </div>
                )}

                <div className="mt-2 text-sm text-gray-600">
                  {savedAnswer?.pointsEarned || 0} / {question.points} pts
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-gray-200 pt-4">
          {isPreview ? (
            <Link
              href={`/courses/${courseId}/quizzes/${quizId}/editor`}
              className="rounded-sm border border-gray-300 bg-gray-100 px-4 py-2 text-sm text-gray-700 no-underline hover:bg-gray-200"
            >
              Edit Quiz
            </Link>
          ) : (
            canRetake && (
              <button
                type="button"
                onClick={startAnotherAttempt}
                className="rounded-sm bg-red-700 px-4 py-2 text-sm text-white hover:bg-red-800"
              >
                Take Another Attempt
              </button>
            )
          )}

          <Link
            href={`/courses/${courseId}/quizzes/${quizId}`}
            className="rounded-sm border border-gray-300 bg-gray-100 px-4 py-2 text-sm text-gray-700 no-underline hover:bg-gray-200"
          >
            Back to Quiz
          </Link>
        </div>
      </div>
    );
  }

  const visibleQuestions = quiz.oneQuestionAtATime ? [currentQuestion] : questions;

  return (
    <div className="p-6">
      <h1 className="mb-4 text-3xl font-semibold text-gray-800">
        {quiz.title}
      </h1>

      {isPreview && ( <div className="mb-5 rounded-sm bg-red-50 p-3 text-red-800"> Preview of the quiz </div> )}

      <div className="mb-6">
        <p className="text-gray-700">
          {quiz.description || "Quiz Instructions"}
        </p>
      </div>

      {visibleQuestions.map((question, index) => { const questionNumber = quiz.oneQuestionAtATime ? currentIndex + 1 : index + 1;
        return (
          <div key={question._id} className="mb-6 rounded-sm border border-gray-400 bg-white" >
            <div className="flex items-center justify-between border-b border-gray-300 bg-gray-100 p-4">
              <h2 className="text-lg font-semibold text-gray-800">
                Question {questionNumber}
              </h2>

              <span className="font-semibold text-gray-600">
                {question.points || "0" } pts
              </span>
            </div>

            <div className="space-y-4 p-6">
              <p className="whitespace-pre-wrap text-gray-800">
                {question.question}
              </p>

              {question.questionType === "MULTIPLE_CHOICE" && (
                <div>
                  {question.choices.map((choice, choiceIndex) => (
                    <label
                      key={choiceIndex}
                      className="flex items-center gap-3 border-b border-gray-200 py-3 text-gray-700"
                    >
                      <input
                        type="radio"
                        name={question._id}
                        checked={ answers[question._id] === choice.text }
                        onChange={() => updateAnswer(question._id, choice.text)}
                        className="h-4 w-4"
                      />
                      {choice.text || `Answer ${choiceIndex + 1}`}
                    </label>
                  ))}
                </div>
              )}

              {question.questionType === "TRUE_FALSE" && (
                <div>
                  {["true", "false"].map((answer) => (
                    <label
                      key={answer}
                      className="flex items-center gap-3 border-b border-gray-200 py-3 text-gray-700"
                    >
                      <input
                        type="radio"
                        name={question._id}
                        checked={answers[question._id] === answer}
                        onChange={() => updateAnswer(question._id, answer) }
                        className="h-4 w-4"
                      />
                      {answer === "true" ? "True" : "False"}
                    </label>
                  ))}
                </div>
              )}

              {question.questionType === "FILL_IN_BLANK" && (
                <input
                  value={answers[question._id] || ""}
                  onChange={(e) => updateAnswer(question._id, e.target.value) }
                  className="w-full rounded-sm border border-gray-400 px-3 py-2 text-sm"
                />
              )}
            </div>
          </div>
        );
      })}

      <div className="flex justify-between gap-3">
        {quiz.oneQuestionAtATime && (
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((previous) => previous - 1)}
            className="rounded-sm border border-gray-300 bg-gray-100 px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 disabled:opacity-40"
          >
            Previous
          </button>
        )}

        {quiz.oneQuestionAtATime && currentIndex < questions.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentIndex((previous) => previous + 1)}
            className="rounded-sm border border-gray-300 bg-gray-100 px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 ml-auto"
          >
            Next
          </button>
        ) : (
          <button
            type="button"
            onClick={submitQuiz}
            className="ml-auto rounded-sm bg-red-700 px-4 py-2 text-sm text-white hover:bg-red-800"
          >
            Submit Quiz
          </button>
        )}
      </div>

      <div className="mt-6 flex justify-end border-gray-200 pt-4">
        <Link
          href={`/courses/${courseId}/quizzes/${quizId}`}
          className="rounded-sm border border-gray-300 bg-gray-100 px-4 py-2 text-sm text-gray-700 hover:bg-gray-200 no-underline"
        >
          Cancel
        </Link>
      </div>
    </div>
  );
}