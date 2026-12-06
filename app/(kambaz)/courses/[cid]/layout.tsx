"use client";

import { ReactNode, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { FaAlignJustify } from "react-icons/fa6";
import CourseNavigation from "./Navigation";
import Breadcrumb from "./Breadcrumb";
import { useCoursesStore } from "../../store/coursesStore";
import { useAccountContext } from "../../account/AccountContext";
import * as client from "../client";

export default function CoursesLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const { cid } = useParams();
  const courseId = typeof cid === "string" ? cid : "";
  const courses = useCoursesStore((state) => state.courses);
  const course = courses.find((c) => c._id === courseId);
  const [showCourseNav, setShowCourseNav] = useState(true);
  const { currentUser } = useAccountContext();
  const router = useRouter();

  const [myCourses, setMyCourses] = useState<any[]>([]);
  const [checkedEnrollment, setCheckedEnrollment] = useState(false);
  useEffect(() => {
    const load = async () => {
      if (!currentUser) return;
      setCheckedEnrollment(false);
      const courses = await client.findMyCourses();
      setMyCourses(courses);
      setCheckedEnrollment(true);
    };
    load();
  }, [currentUser]);

  const enrolled =
    currentUser !== null && myCourses.some((course) => course._id === courseId);
  useEffect(() => {
    if (checkedEnrollment && !enrolled) {
      router.push("/dashboard");
    }
  }, [checkedEnrollment, enrolled, router]);
  if (!checkedEnrollment || !enrolled) return null;

  return (
    <div id="wd-courses">
      <h2 className="text-2xl font-semibold text-red-600">
        <FaAlignJustify
          title="Toggle course navigation"
          className="me-4 mb-1 inline cursor-pointer text-xl"
          onClick={() => setShowCourseNav(!showCourseNav)}
        />
        <Breadcrumb course={course} />
      </h2>
      <hr className="my-3" />
      <div className="flex gap-4">
        {showCourseNav ? (
          <div className="hidden w-[140px] shrink-0 md:block">
            <CourseNavigation cid={courseId} />
          </div>
        ) : null}
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}


// "use client";

// import { ReactNode, useEffect, useState } from "react";
// import { useParams, useRouter } from "next/navigation";
// import { FaAlignJustify } from "react-icons/fa6";
// import CourseNavigation from "./Navigation";
// import Breadcrumb from "./Breadcrumb";
// import { useCoursesStore } from "../../store/coursesStore";
// import { useEnrollmentsStore } from "../../store/enrollmentsStore";
// import { useAccountContext } from "../../account/AccountContext";
// import * as client from "../client";

// export default function CoursesLayout({
//   children,
// }: Readonly<{
//   children: ReactNode;
// }>) {
//   const { cid } = useParams();
//   const courseId = typeof cid === "string" ? cid : "";
//   const courses = useCoursesStore((state) => state.courses);
//   const course = courses.find((c) => c._id === courseId);
//   const [showCourseNav, setShowCourseNav] = useState(true);
//   const { currentUser } = useAccountContext();

//   const enrollments = useEnrollmentsStore((state) => state.enrollments);
//   const router = useRouter();
//   const enrolled =
//     currentUser !== null &&
//     enrollments.some(
//       (e) => e.user === currentUser._id && e.course === courseId,
//     );
//   useEffect(() => {
//     if (!enrolled) router.push("/dashboard");
//   }, [enrolled, router]);

//   if (!enrolled) return null;
//   return (
//     <div id="wd-courses">
//       <h2 className="text-2xl font-semibold text-red-600">
//         <FaAlignJustify title="Toggle course navigation" className="me-4 mb-1 inline cursor-pointer text-xl"
//           onClick={() => setShowCourseNav(!showCourseNav)} />
//         <Breadcrumb course={course} />
//       </h2>
//       <hr className="my-3" />
//       <div className="flex gap-4">
//         {showCourseNav ? (
//           <div className="hidden w-[140px] shrink-0 md:block">
//             <CourseNavigation cid={courseId} />
//           </div>
//         ) : null}
//         <div className="min-w-0 flex-1">{children}</div>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { ReactNode, useState } from "react";
// import { useParams } from "next/navigation";
// import { FaAlignJustify } from "react-icons/fa6";
// import CourseNavigation from "./Navigation";
// import Breadcrumb from "./Breadcrumb";
// import { useCoursesStore } from "../../store/coursesStore";

// export default function CoursesLayout({
//   children,
// }: Readonly<{
//   children: ReactNode;
// }>) {
//   const { cid } = useParams();
//   const courseId = typeof cid === "string" ? cid : "";
//   const courses = useCoursesStore((state) => state.courses);
//   const course = courses.find((c) => c._id === courseId);
//   const [showCourseNav, setShowCourseNav] = useState(true);

//   return (
//     <div id="wd-courses">
//       <h2 className="text-2xl font-semibold text-red-600">
//         <FaAlignJustify
//           className="me-4 mb-1 inline cursor-pointer text-xl"
//           onClick={() => setShowCourseNav(!showCourseNav)}
//           title="Toggle course navigation"
//         />
//         <Breadcrumb course={course} />
//       </h2>
//       <hr className="my-3" />
//       <div className="flex gap-4">
//         {showCourseNav ? (
//           <div className="hidden w-[140px] shrink-0 md:block">
//             <CourseNavigation cid={courseId} />
//           </div>
//         ) : null}
//         <div className="min-w-0 flex-1">{children}</div>
//       </div>
//     </div>
//   );
// }


// import { ReactNode } from "react";
// import { FaAlignJustify } from "react-icons/fa6";
// import CourseNavigation from "./Navigation";
// import Breadcrumb from "./Breadcrumb";
// import { courses } from "../../database";

// export default async function CoursesLayout({
//   children,
//   params,
// }: Readonly<{
//   children: ReactNode;
//   params: Promise<{ cid: string }>;
// }>) {
//   const { cid } = await params;
//   const course = courses.find((c) => c._id === cid);
//   return (
//     <div id="wd-courses">
//       <h2 className="text-2xl font-semibold text-red-600">
//         <FaAlignJustify className="me-4 mb-1 inline text-xl" />
//         <Breadcrumb course={course} />
//         <span className="ml-2 text-sm font-normal">({course?._id})</span>
//       </h2>
//       <hr className="my-3" />
//       <div className="flex gap-4">
//         <div className="hidden w-[140px] shrink-0 md:block">
//           <CourseNavigation cid={cid} />
//         </div>
//         <div className="min-w-0 flex-1">{children}</div>
//       </div>
//     </div>
//   );
// }


// import { ReactNode } from "react";
// import CourseNavigation from "./Navigation";

// export default async function CoursesLayout({
//   children,
//   params,
// }: Readonly<{
//   children: ReactNode;
//   params: Promise<{ cid: string }>;
// }>) {
//   const { cid } = await params;
//   return (
//     <div id="wd-courses">
//       <h2>Courses {cid}</h2>
//       <hr />
//       <div className="flex gap-4">
//         <div className="hidden w-[140px] shrink-0 md:block">
//           <CourseNavigation cid={cid} />
//         </div>
//         <div className="min-w-0 flex-1">{children}</div>
//       </div>
//     </div>
//   );
// }