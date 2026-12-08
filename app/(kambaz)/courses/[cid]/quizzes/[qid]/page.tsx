"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAccountContext } from "../../../../account/AccountContext";
import type { Quiz } from "../../../../store/quizzesStore";
import * as client from "../../../client";

export default function QuizDetails() {
  const { cid, qid } = useParams();

  const courseId = String(cid);
  const quizId = String(qid);

  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";

  const [quiz, setQuiz] = useState<Quiz | null>(null);

  const load = async () => {
    const quizzes = await client.findQuizzesForCourse(courseId);
    const found = quizzes.find((q: Quiz) => q._id === quizId);
    setQuiz(found || null);
  };
  useEffect(() => {
    load();
  }, [courseId, quizId]);

  // null checker slience...
  if (!quiz) return null

  return (
    <div className="p-6">
      <h1 className="mb-4 text-3xl font-semibold text-gray-800">{quiz.title}</h1>

      <hr className="mb-4" />
     <div className="mb-6 space-y-3">
       <p>
         <strong>Description:</strong> {quiz.description || "None"}
       </p>
       <p>
         <strong>Points:</strong> {quiz.points}
       </p>
       <p>
         <strong>Time Limit:</strong> {quiz.timeLimit} Minutes
       </p>
       <p>
         <strong>Total Attempts Allowed:</strong>{" "}
         {quiz.multipleAttempts ? quiz.howManyAttempts : 1}
       </p>
       <p>
         <strong>Due:</strong> {quiz.due || "None"}
       </p>
       <p>
         <strong>Available:</strong> {quiz.available || "None"}
       </p>
       <p>
         <strong>Until:</strong> {quiz.availableUntil || "None"}
       </p>

       {isFaculty && (
         <>
           <p>
             <strong>Quiz Type:</strong> {quiz.quizType.replaceAll("_", " ")}
           </p>
           <p>
             <strong>Questions:</strong> {quiz.questionCount}
           </p>
           <p>
             <strong>Assignment Group:</strong> {quiz.assignmentGroup}
           </p>
           <p>
             <strong>Shuffle Answers:</strong> {quiz.shuffleAnswers ? "Yes" : "No"}
           </p>
           <p>
             <strong>Multiple Attempts:</strong>{" "}
             {quiz.multipleAttempts ? "Yes" : "No"}
           </p>
           <p>
             <strong>How Many Attempts:</strong> {quiz.howManyAttempts}
           </p>
           <p>
             <strong>Show Correct Answers:</strong>{" "}
             {quiz.showCorrectAnswers ? "Yes" : "No"}
           </p>
           <p>
             <strong>Access Code:</strong> {quiz.accessCode || "None"}
           </p>
           <p>
             <strong>One Question at a Time:</strong>{" "}
             {quiz.oneQuestionAtATime ? "Yes" : "No"}
           </p>
           <p>
             <strong>Webcam Required:</strong>{" "}
             {quiz.webcamRequired ? "Yes" : "No"}
           </p>
           <p>
             <strong>Lock Questions After Answering:</strong>{" "}
             {quiz.lockQuestionsAfterAnswering ? "Yes" : "No"}
           </p>
         </>
       )}
     </div>

      <hr className="mb-4" />
      <div className="flex justify-end gap-2">
        <Link
          href={`/courses/${courseId}/quizzes`}
          className="rounded border border-gray-300 bg-gray-100 px-4 py-2 text-sm text-gray-700 no-underline"
        >
          Back
        </Link>

        {isFaculty ? (
          <>
            <Link href={`/courses/${courseId}/quizzes/${quizId}/take?preview=true`} className="rounded border px-4 py-2 text-sm text-gray-700 no-underline">
              Preview
            </Link>
            <Link href={`/courses/${courseId}/quizzes/${quizId}/editor`} className="rounded bg-red-700 px-4 py-2 text-sm text-white no-underline">
              Edit
            </Link>
          </>
        ) : (
          <Link href={`/courses/${courseId}/quizzes/${quizId}/take`} className="rounded bg-red-700 px-4 py-2 text-sm text-white no-underline">
            Start Quiz
          </Link>
        )}
      </div>
    </div>
  );
}
