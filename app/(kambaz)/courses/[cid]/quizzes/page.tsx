"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaPlus, FaEllipsisV, FaCheckCircle } from "react-icons/fa";
import QuizItem from "./QuizItem";
import { useAccountContext } from "../../../account/AccountContext";
import { emptyQuiz, useQuizzesStore, type Quiz } from "../../../store/quizzesStore";
import * as client from "../../client";

export default function Quizzes() {
  const { cid } = useParams();
  const router = useRouter();
  const courseId = String(cid);

  const quizzes = useQuizzesStore((state) => state.quizzes);
  const setQuizzes = useQuizzesStore((state) => state.setQuizzes);

  const { currentUser } = useAccountContext();
  const isFaculty = currentUser?.role === "FACULTY";

  const [menuOpen, setMenuOpen] = useState(false);
  const [sortBy, setSortBy] = useState("name");

  const loadQuizzes = async () => {
    const data = await client.findQuizzesForCourse(courseId);
    setQuizzes(data);
  };
  useEffect(() => {
    loadQuizzes();
  }, [courseId]);

  // router push is href basically
  const onAddQuiz = async () => {
    const created = await client.createQuizForCourse(courseId, { ...emptyQuiz, course: courseId,});
    router.push(`/courses/${courseId}/quizzes/${created._id}`);
  };

  const onDeleteQuiz = async (quizId: string) => {
    await client.deleteQuiz(quizId);
    await loadQuizzes();
  };

  // updatequiz but only the publish/unpublished property
  const onPublishQuiz = async (quiz: Quiz) => {
    await client.updateQuiz({ ...quiz, published: !quiz.published, });
    await loadQuizzes();
  };

  // students should only see published quizzes
  const visibleQuizzes = isFaculty
    ? quizzes.filter((quiz) => quiz.course === courseId)
    : quizzes.filter((quiz) => quiz.course === courseId && quiz.published);

  // sort quizzes
  const sortedQuizzes = [...visibleQuizzes].sort((a, b) => {
    if (sortBy === "name") {
      return a.title.localeCompare(b.title);
    }
    if (sortBy === "due") {
      return (a.due || "").localeCompare(b.due || "");
    }
    if (sortBy === "available") {
      return (a.available || "").localeCompare(b.available || "");
    }
    return 0;
  });

  // doesn't seem like search feature was part of requirement, omitted
  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        {isFaculty && (
          <button
            type="button"
            onClick={onAddQuiz}
            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            <FaPlus /> Quiz
          </button>
        )}

        {/* sorting context menu */}
        <div className="relative ml-auto">
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            title="Sort quizzes"
            className="rounded border px-3 py-2 text-neutral-700 hover:bg-neutral-100"
          >
            <FaEllipsisV />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-full z-10 mt-1 w-44 rounded border border-neutral-300 bg-white py-1 shadow-lg">
              <div className="px-3 py-2 text-sm font-semibold text-neutral-500">
                Sort by
              </div>

              <button
                type="button"
                onClick={() => {
                  setSortBy("name");
                  setMenuOpen(false);
                }}
                className="w-full px-3 py-2 text-left text-sm hover:bg-neutral-100"
              >
                {/* for the forget, && can also mean if the left true then right (instead of just AND)! basically ? without the uh extra stuff */}
                Name {sortBy === "name" && <FaCheckCircle/>}
              </button>

              <button
                type="button"
                onClick={() => {
                  setSortBy("due");
                  setMenuOpen(false);
                }}
                className="w-full px-3 py-2 text-left text-sm hover:bg-neutral-100"
              >
                Due date {sortBy === "due" && <FaCheckCircle/>}
              </button>

              <button
                type="button"
                onClick={() => {
                  setSortBy("available");
                  setMenuOpen(false);
                }}
                className="w-full px-3 py-2 text-left text-sm hover:bg-neutral-100"
              >
                Available date {sortBy === "available" && <FaCheckCircle/>}
              </button>
            </div>
          )}
        </div>
      </div>

      <hr className="mb-4" />

      {/* create quiz message only shows up if u faculty */}
      {sortedQuizzes.length === 0 ? (
        isFaculty && (
          <div className="p-6 text-center text-neutral-600">
            Click + Quiz to create Quiz.
          </div>
        )
      ) : (
        <div>
          <h3 className="mb-3 flex items-center justify-between rounded bg-neutral-200 p-3 text-l">
            Assignment Quizzes
          </h3>

          <ul className="m-0 list-none p-0">
            {sortedQuizzes.map((quiz) => (
              <QuizItem
                key={quiz._id}
                quiz={quiz}
                isFaculty={isFaculty}
                onDelete={onDeleteQuiz}
                onPublish={onPublishQuiz}
              />
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}