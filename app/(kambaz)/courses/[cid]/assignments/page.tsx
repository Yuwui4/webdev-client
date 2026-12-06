"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { FaPlus, FaSearch } from "react-icons/fa";
import AssignmentItem from "./AssignmentItem";
import { useAssignmentsStore } from "../../../store/assignmentsStore";
import * as client from "../../client";


export default function Assignments() {
  const { cid } = useParams();

  const assignments = useAssignmentsStore((state) => state.assignments);
  const setAssignments = useAssignmentsStore((state) => state.setAssignments);
  const deleteAssignment = useAssignmentsStore((state) => state.deleteAssignment);

  const courseId = String(cid);

  useEffect(() => {
    const load = async () => { setAssignments(await client.findAssignmentsForCourse(courseId)); };
    load();
  }, [courseId]);

  const onDeleteAssignment = async (assignmentId: string) => {
    await client.deleteAssignment(assignmentId);
    deleteAssignment(assignmentId);
  };

  return (
    <div id="wd-assignments">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="relative">
          <FaSearch className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-neutral-500" />
          <input
            placeholder="Search for Assignments"
            id="wd-search-assignment"
            className="rounded border py-1.5 pr-3 pl-9 text-sm"
          />
        </div>

        <div className="flex gap-2">
          <button
            id="wd-add-assignment-group"
            type="button"
            className="inline-flex items-center gap-1 rounded border px-3 py-1.5 text-sm"
          >
            <FaPlus /> Group
          </button>

          {/* new assignment, since id gets assigned, aid can be anything, make it new so the editor knows */}
          <Link
            id="wd-add-assignment"
            href={`/courses/${cid}/assignments/new`}
            className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white no-underline"
          >
            <FaPlus /> Assignment
          </Link>
        </div>
      </div>

      <h3
        id="wd-assignments-title"
        className="mb-3 flex items-center justify-between rounded bg-neutral-200 p-3 text-lg"
      >
        <span>ASSIGNMENTS 40% of Total</span>

        <button
          type="button"
          className="rounded border bg-white px-2 py-0.5 text-sm"
        >
          <FaPlus />
        </button>
      </h3>

      {/* updated to take info from store */}
      <ul id="wd-assignment-list" className="m-0 list-none p-0">
        {assignments.map((assignment) => (
          <AssignmentItem
            cid={courseId}
            aid={assignment._id}
            title={assignment.title}
            details={`Multiple Modules | Not available until ${assignment.available} | Due ${assignment.due} | ${assignment.points} pts`}
            key={assignment._id}
            onDelete={onDeleteAssignment}
          />
        ))}
      </ul>
    </div>
  );
}


// import { FaPlus, FaSearch } from "react-icons/fa";
// import AssignmentItem from "./AssignmentItem";
// import * as db from "../../../database";

// export default async function Assignments({
//   params,
// }: {
//   params: Promise<{ cid: string }>;
// }) {
//   const { cid } = await params;
//   const assignementsFiltered = db.assignments.filter((assignment) => assignment.course === cid);
  
//   return (
//     <div id="wd-assignments">
//       <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
//         <div className="relative">
//           <FaSearch className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-neutral-500" />
//           <input
//             placeholder="Search for Assignments"
//             id="wd-search-assignment"
//             className="rounded border py-1.5 pr-3 pl-9 text-sm"
//           />
//         </div>
//         <div className="flex gap-2">
//           <button
//             id="wd-add-assignment-group"
//             type="button"
//             className="inline-flex items-center gap-1 rounded border px-3 py-1.5 text-sm"
//           >
//             <FaPlus /> Group
//           </button>
//           <button
//             id="wd-add-assignment"
//             type="button"
//             className="inline-flex items-center gap-1 rounded bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
//           >
//             <FaPlus /> Assignment
//           </button>
//         </div>
//       </div>
//       <h3
//         id="wd-assignments-title"
//         className="mb-3 flex items-center justify-between rounded bg-neutral-200 p-3 text-lg"
//       >
//         <span>ASSIGNMENTS 40% of Total</span>
//         <button type="button" className="rounded border bg-white px-2 py-0.5 text-sm">
//           <FaPlus />
//         </button>
//       </h3>
//       <ul id="wd-assignment-list" className="m-0 list-none p-0">
//         {assignementsFiltered.map((assignment) => (
//           <AssignmentItem
//             cid={cid}
//             aid={assignment._id}
//             title={assignment.title}
//             details={`Multiple Modules | Not available until ${assignment.available} | Due ${assignment.due} | ${assignment.points} pts`}
//             key={assignment._id}
//           />
//         ))}
//       </ul>
//     </div>
//   );
// }


        {/* at least three AssignmentItems using cid
        <AssignmentItem
          cid={cid}
          aid="A1"
          title="A1 - ENV + HTML"
          details="Multiple Modules | Not available until May 6 at 12:00am | 
          Due May 13 at 11:59pm | 100 pts"
        />

        <AssignmentItem
          cid={cid}
          aid="ai-a"
          title="A9 - Sample assignment"
          details="Multiple Modules | Not available until May 6 at 12:00am | Due May 13 at 11:59pm | 100 pts"
        />

        <AssignmentItem
          cid={cid}
          aid="A2"
          title="A2 - CSS + TAILWIND"
          details="Multiple Modules | Not available until May 13 at 12:00am | 
          Due May 20 at 11:59pm | 100 pts"
        />

        <AssignmentItem
          cid={cid}
          aid="A3"
          title="A3 - JAVASCRIPT + REACT"
          details="Multiple Modules | Not available until May 20 at 12:00am | 
          Due May 27 at 11:59pm | 100 pts"
        />

        <AssignmentItem
          cid={cid}
          aid="A4"
          title="A4 - BECOME FOREST GREEN GOOBER"
          details="Multiple Modules | Not available until May 27 at 12:00am | 
          Due June 04 at 11:59pm | 100 pts"
        /> */}