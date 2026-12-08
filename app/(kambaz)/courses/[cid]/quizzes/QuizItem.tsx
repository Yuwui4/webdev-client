"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaRocket, FaTrash, FaEllipsisV, FaCheckCircle, FaBan, FaEdit } from "react-icons/fa";
import type { Quiz } from "../../../store/quizzesStore";
import { useAccountContext } from "../../../account/AccountContext";
import * as client from "../../client";

// thank you once again assignment past me, formatting copying feels so freeing...

export default function QuizItem({ quiz, isFaculty, onDelete, onPublish, }: {
  quiz: Quiz;
  isFaculty: boolean;
  onDelete: (quizId: string) => void;
  onPublish: (quiz: Quiz) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { currentUser } = useAccountContext();
  const [lastAttempt, setLastAttempt] = useState<any>(null);


  // im so ded rn is it finally over
  // future me plz rem stuff despite me crunching through this...
  const load = async () => {
    if (!isFaculty && currentUser) {
      const attempt = await client.findMyQuizAttempt(quiz._id, currentUser._id);
      setLastAttempt(attempt);
    }
  };
  useEffect(() => {
    load();
  }, [quiz._id, currentUser, isFaculty]);

  const getAvailability = () => {
    const now = new Date();
    if (quiz.available && now < new Date(quiz.available)) {
      return `Not available until ${quiz.available}`;
    }
    if (quiz.availableUntil && now > new Date(quiz.availableUntil)) {
      return "Closed";
    }
    return "Available";
  };

  const deleteCheck = () => {
    const confirmed = confirm(
      `Are you sure you want to remove "${quiz.title}"?`
    );
    if (confirmed) {
      onDelete(quiz._id);
    }
    setMenuOpen(false);
  };

  return (
    <li className="wd-quiz-list-item mb-3 flex items-center gap-3 border border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-3">
      <FaRocket className="mt-1 shrink-0 text-xl text-green-700" />

      <div className="flex flex-1 flex-col">
        <Link
          href={`/courses/${quiz.course}/quizzes/${quiz._id}`}
          className="wd-quiz-link font-semibold text-neutral-900 no-underline"
        >
          {quiz.title}
        </Link>

        <div className="mt-1 text-sm text-neutral-600">
          {getAvailability()}{"  |  "} Due {quiz.due || "No due date"} {"  |  "} {quiz.points} pts {"  |  "} {quiz.questionCount} Questions
          {!isFaculty && lastAttempt && ( <>{"  |  "} Last Attempt: {lastAttempt.score} / {lastAttempt.totalPoints} pts</> )}
        </div>
      </div>

      {isFaculty && (
        <>
          {/* publish status icon but it button */}
          <button
            type="button"
            onClick={() => onPublish(quiz)}
            title={quiz.published ? "Unpublish quiz" : "Publish quiz"}
            className="bg-transparent border-0"
          >
            {quiz.published ? ( <FaCheckCircle className="text-green-600" /> ) : ( <FaBan className="text-red-600" /> )}
          </button>

          <div className="relative">
            {/* three dots */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              title="Quiz options"
              className="rounded border px-3 py-2 text-neutral-700 hover:bg-neutral-100"
            >
              <FaEllipsisV />
            </button>

            {/* menu */}
            {menuOpen && (
              <div className="absolute right-0 top-full z-10 mt-1 w-44 rounded border border-neutral-300 bg-white py-1">
                <Link
                  href={`/courses/${quiz.course}/quizzes/${quiz._id}`}
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center gap-2 px-3 py-2 text-sm text-neutral-800 no-underline hover:bg-neutral-100"
                >
                  <FaEdit />
                  Edit
                </Link>

                <button
                  type="button"
                  onClick={() => { onPublish(quiz); setMenuOpen(false); }}
                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm no-underline hover:bg-neutral-100 border-0 bg-transparent"
                >
                  {quiz.published ? ( <> <FaBan className="text-red-600" /> Unpublish </> ) : ( <> <FaCheckCircle className="text-green-600" /> Publish </> )}
                </button>

                <button
                  type="button"
                  onClick={deleteCheck}
                  className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm no-underline hover:bg-neutral-100 border-0 bg-transparent"
                >
                  <FaTrash className="text-red-600"/>
                  Delete
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {!isFaculty && (
        <span title={quiz.published ? "Published" : "Unpublished"}>
          {quiz.published ? ( <FaCheckCircle className="text-green-600" /> ) : ( <FaBan className="text-red-600" /> )}
        </span>
      )}
    </li>
  );
}

// "use client";

// import { useState, useEffect } from "react";
// import Link from "next/link";
// import { FaRocket, FaTrash, FaEllipsisV, FaCheckCircle, FaBan, FaEdit } from "react-icons/fa";
// import type { Quiz } from "../../../store/quizzesStore";
// import { useAccountContext } from "../../../account/AccountContext";
// import * as client from "../../client";

// export default function QuizItem({ quiz, isFaculty, onDelete, onPublish, }: {
//   quiz: Quiz;
//   isFaculty: boolean;
//   onDelete: (quizId: string) => void;
//   onPublish: (quiz: Quiz) => void;
// }) {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const { currentUser } = useAccountContext();
//   const [lastAttempt, setLastAttempt] = useState<any>(null);


//   // im so ded rn is it finally over
//   // future me plz rem stuff despite me crunching through this...
//   const load = async () => {
//     if (!isFaculty && currentUser) {
//       const attempt = await client.findMyQuizAttempt(quiz._id, currentUser._id);
//       setLastAttempt(attempt);
//     }
//   };
//   useEffect(() => {
//     load();
//   }, [quiz._id, currentUser, isFaculty]);

//   const getAvailability = () => {
//     const now = new Date();
//     if (quiz.available && now < new Date(quiz.available)) {
//       return `Not available until ${quiz.available}`;
//     }
//     if (quiz.availableUntil && now > new Date(quiz.availableUntil)) {
//       return "Closed";
//     }
//     return "Available";
//   };

//   const deleteCheck = () => {
//     const confirmed = confirm(
//       `Are you sure you want to remove "${quiz.title}"?`
//     );
//     if (confirmed) {
//       onDelete(quiz._id);
//     }
//     setMenuOpen(false);
//   };

//   return (
//     <li className="wd-quiz-list-item mb-0 flex items-center gap-3 border border-neutral-300 border-l-[3px] border-l-green-600 bg-white p-4">
//       <FaRocket className="shrink-0 text-green-700" />

//       <div className="flex flex-1 flex-col">
//         <Link
//           href={`/courses/${quiz.course}/quizzes/${quiz._id}`}
//           className="wd-quiz-link font-semibold text-neutral-900 no-underline"
//         >
//           {quiz.title}
//         </Link>

//         <div className="mt-1 text-sm text-neutral-600">
//           {getAvailability()}{"  |  "} Due {quiz.due || "No due date"} {"  |  "} {quiz.points} pts {"  |  "} {quiz.questionCount} Questions
//           {!isFaculty && lastAttempt && ( <>{"  |  "} Last Attempt: {lastAttempt.score} / {lastAttempt.totalPoints} pts</> )}
//         </div>
//       </div>

//       {isFaculty && (
//         <>
//           {/* publish status icon but it button */}
//           <button
//             type="button"
//             onClick={() => onPublish(quiz)}
//             title={quiz.published ? "Unpublish quiz" : "Publish quiz"}
//             className="bg-transparent border-0"
//           >
//             {quiz.published ? ( <FaCheckCircle className="text-green-600" /> ) : ( <FaBan className="text-red-600" /> )}
//           </button>

//           <div className="relative">
//             {/* three dots */}
//             <button
//               type="button"
//               onClick={() => setMenuOpen(!menuOpen)}
//               title="Quiz options"
//               className="rounded border px-3 py-2 text-neutral-700 hover:bg-neutral-100"
//             >
//               <FaEllipsisV />
//             </button>

//             {/* menu */}
//             {menuOpen && (
//               <div className="absolute right-0 top-full z-10 mt-1 w-44 rounded border border-neutral-300 bg-white py-1">
//                 <Link
//                   href={`/courses/${quiz.course}/quizzes/${quiz._id}`}
//                   onClick={() => setMenuOpen(false)}
//                   className="flex w-full items-center gap-2 px-3 py-2 text-sm text-neutral-800 no-underline hover:bg-neutral-100"
//                 >
//                   <FaEdit />
//                   Edit
//                 </Link>

//                 <button
//                   type="button"
//                   onClick={() => { onPublish(quiz); setMenuOpen(false); }}
//                   className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm no-underline hover:bg-neutral-100 border-0 bg-transparent"
//                 >
//                   {quiz.published ? ( <> <FaBan className="text-red-600" /> Unpublish </> ) : ( <> <FaCheckCircle className="text-green-600" /> Publish </> )}
//                 </button>

//                 <button
//                   type="button"
//                   onClick={deleteCheck}
//                   className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm no-underline hover:bg-neutral-100 border-0 bg-transparent"
//                 >
//                   <FaTrash className="text-red-600"/>
//                   Delete
//                 </button>
//               </div>
//             )}
//           </div>
//         </>
//       )}

//       {!isFaculty && (
//         <span title={quiz.published ? "Published" : "Unpublished"}>
//           {quiz.published ? ( <FaCheckCircle className="text-green-600" /> ) : ( <FaBan className="text-red-600" /> )}
//         </span>
//       )}
//     </li>
//   );
// }