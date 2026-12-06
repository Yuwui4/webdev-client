"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import * as client from "../../client";
import Module from "./Module";
import ModulesControls from "./ModulesControls";
import { useModulesStore } from "../../../store/modulesStore";

export default function Modules() {
  const { cid } = useParams();
  const modules = useModulesStore((state) => state.modules);
  const setModules = useModulesStore((state) => state.setModules);
  const addModule = useModulesStore((state) => state.addModule);
  const deleteModule = useModulesStore((state) => state.deleteModule);
  const updateModule = useModulesStore((state) => state.updateModule);

  const courseId = String(cid);

  const load = async () => {
    setModules(await client.findModulesForCourse(courseId));
  };
  useEffect(() => {
    load();
  }, [courseId]);
  
  // useEffect(() => {
  //   const load = async () => {
  //     setModules(await client.findModulesForCourse(courseId));
  //   };
  //   load();
  // }, [courseId, setModules]);

  const onAddModule = async (moduleName: string) => {
    const created = await client.createModuleForCourse(courseId, {
      name: moduleName,
    });
    addModule(created);
  };

  // const onAddModule = async () => {
  //   const created = await client.createModuleForCourse(courseId, {
  //     name: moduleName,
  //   });
  //   addModule(created);
  // };

  
  const onRemoveModule = async (moduleId: string) => {
    await client.deleteModule(moduleId);
    deleteModule(moduleId);
  };

  const onUpdateModule = async (module: any) => {
    const saved = await client.updateModule(module);
    updateModule(saved);
  };

  // const onUpdateModule = async (module) => {
  //   const saved = await client.updateModule(module);
  //   updateModule(saved);
  // };

  return (
    <div className="wd-modules">

      <ModulesControls onAddModule={onAddModule} />

      <ul id="wd-modules" className="m-0 list-none p-0">
        {modules
          .map((module) => (
            <Module
              key={module._id}
              module={module}
              onUpdateModule={onUpdateModule}
              onRemoveModule={onRemoveModule}
            />
          ))}
      </ul>

    </div>
  );
}


// "use client";

// import { useParams } from "next/navigation";
// import Module from "./Module";
// import ModulesControls from "./ModulesControls";
// import { useModulesStore } from "../../../store/modulesStore";

// export default function Modules() {
//   const { cid } = useParams();
//   const modules = useModulesStore((state) => state.modules);
//   return (
//     <div className="wd-modules">

//       <ModulesControls />

//       <ul id="wd-modules" className="m-0 list-none p-0">
//         {modules
//           .filter((module) => module.course === cid)
//           .map((module) => (
//             <Module key={module._id} module={module} />
//           ))}
//       </ul>

//     </div>
//   );
// }

// "use client";

// import { useParams } from "next/navigation";
// import Module from "./Module";
// import Lesson from "./Lesson";
// import * as db from "../../../database";

// export default function Modules() {
//   const { cid } = useParams();
//   const modules = db.modules.filter((module) => module.course === cid);
//   return (
//     <div>
//       <div className="mb-3 flex flex-wrap items-center gap-2">
//         <button
//           type="button"
//           className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
//         >
//           Collapse All
//         </button>
//         <button
//           type="button"
//           className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
//         >
//           View Progress
//         </button>
//         <select
//           defaultValue="publish-all"
//           className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
//         >
//           <option value="publish-all">Publish All</option>
//           <option value="unpublish-all">Unpublish All</option>
//         </select>
//         <button
//           type="button"
//           className="rounded border border-red-600 bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
//         >
//           + Module
//         </button>
//       </div>
//       <ul id="wd-modules" className="m-0 list-none p-0">
//         {modules.map((module) => (
//           <Module key={module._id} title={module.name}>
//             {module.lessons?.map((lesson) => (
//               <Lesson key={lesson._id} title={lesson.name} />
//             ))}
//           </Module>
//         ))}
//       </ul>
//     </div>
//   );
// }

// import Module from "./Module";
// import Lesson from "./Lesson";

// export default function Modules() {
//   return (
//     <div>
//       <div className="mb-3 flex flex-wrap items-center gap-2">
//         <button
//           type="button"
//           className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
//         >
//           Collapse All
//         </button>
//         <button
//           type="button"
//           className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
//         >
//           View Progress
//         </button>
//         <select
//           defaultValue="publish-all"
//           className="rounded border border-neutral-300 bg-white px-3 py-1.5 text-sm"
//         >
//           <option value="publish-all">Publish All</option>
//         </select>
//         <button
//           type="button"
//           className="rounded border border-red-600 bg-red-600 px-3 py-1.5 text-sm font-medium text-white"
//         >
//           + Module
//         </button>
//       </div>
//       {/* ...Module / Lesson tree... */}
//       <ul id="wd-modules" className="m-0 list-none p-0">
//         <Module title="Week 1, Lecture 1 - Course Introduction, Syllabus, Agenda">
//           <Lesson title="LEARNING OBJECTIVES">
//             <li className="wd-content-item">Introduction to the course</li>
//             <li className="wd-content-item">Learn what is Web Development</li>
//           </Lesson>
//           <Lesson title="READING">
//             <li className="wd-content-item">
//               Full Stack Developer - Chapter 1 - Introduction
//             </li>
//             <li className="wd-content-item">
//               Full Stack Developer - Chapter 2 - Creating User Interfaces
//             </li>
//           </Lesson>
//           <Lesson title="SLIDES">
//             <li className="wd-content-item">Introduction to Web Development</li>
//             <li className="wd-content-item">
//               Creating an HTTP server with Node.js
//             </li>
//             <li className="wd-content-item">Creating a React Application</li>
//           </Lesson>
//         </Module>
//         <Module title="Week 2">{/* Expand lessons on your own */}
//           <Lesson title="LEARNING OBJECTIVES">
//             <li className="wd-content-item">Learn HTML</li>
//           </Lesson>
//         </Module>
//         <Module title="Week 3">  
//           <Lesson title="LEARNING OBJECTIVES">
//             <li className="wd-content-item">How to style: CSS</li>
//           </Lesson>
//         </Module>
//         <Module title="Week 4">  
//           <Lesson title="GOOBY GOOBY GOO!">
//             <li className="wd-content-item">Becoming Forest Green Goober</li>
//           </Lesson>
//         </Module>
//         <Module title="Sample module (AI)">
//           <Lesson title="Sample lesson (AI)">
//             <li className="wd-content-item">
//               Sample lesson content
//             </li>
//           </Lesson>
//         </Module>
//       </ul>
//     </div>
//   );
// }