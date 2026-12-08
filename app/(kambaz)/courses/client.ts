import axios from "axios";

const axiosWithCredentials = axios.create({ withCredentials: true });
const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;
const COURSES_API = `${HTTP_SERVER}/api/courses`;
const USERS_API = `${HTTP_SERVER}/api/users`;
const MODULES_API = `${HTTP_SERVER}/api/modules`;
const ASSIGNMENTS_API = `${HTTP_SERVER}/api/assignments`;
const QUIZZES_API = `${HTTP_SERVER}/api/quizzes`;

export const fetchAllCourses = async () => {
  const { data } = await axios.get(COURSES_API);
  return data;
};

export const findMyCourses = async () => {
  const { data } = await axiosWithCredentials.get(`${USERS_API}/current/courses`);
  return data;
};

// export const createCourse = async (course: unknown) => {
//   const { data } = await axiosWithCredentials.post(
//     `${USERS_API}/current/courses`,
//     course,
//   );
//   return data;
// };
export const createCourse = async (course: unknown) => {
  const { data } = await axiosWithCredentials.post(COURSES_API, course);
  return data;
};

export const deleteCourse = async (courseId: string) => {
  const { data } = await axios.delete(`${COURSES_API}/${courseId}`);
  return data;
};

export const updateCourse = async (course: { _id: string }) => {
  const { data } = await axios.put(`${COURSES_API}/${course._id}`, course);
  return data;
};

export const findCourseById = async (courseId: string) => {
  const { data } = await axios.get(`${COURSES_API}/${courseId}`);
  return data;
};

export const findModulesForCourse = async (courseId: string) => {
  const response = await axios.get(`${COURSES_API}/${courseId}/modules`);
  return response.data;
};

export const createModuleForCourse = async (courseId: string, module: unknown) => {
  const response = await axios.post(`${COURSES_API}/${courseId}/modules`, module);
  return response.data;
};

export const deleteModule = async (moduleId: string) => {
  const response = await axios.delete(`${MODULES_API}/${moduleId}`);
  return response.data;
};

export const updateModule = async (module: { _id: string }) => {
  const { data } = await axios.put(`${MODULES_API}/${module._id}`, module);
  return data;
};

export const findAssignmentsForCourse = async (courseId: string) => {
  const { data } = await axios.get(`${COURSES_API}/${courseId}/assignments`);
  return data;
};

export const createAssignmentForCourse = async (courseId: string, assignment: unknown) => {
  const { data } = await axios.post(
    `${COURSES_API}/${courseId}/assignments`,
    assignment,
  );
  return data;
};

export const updateAssignment = async (assignment: { _id: string }) => {
  const { data } = await axios.put(`${ASSIGNMENTS_API}/${assignment._id}`, assignment);
  return data;
};

export const deleteAssignment = async (assignmentId: string) => {
  const { data } = await axios.delete(`${ASSIGNMENTS_API}/${assignmentId}`);
  return data;
};

export const findEnrollments = async (uid: string) => {
  const { data } = await axios.get(
    `${HTTP_SERVER}/api/users/${uid}/enrollments`,
  );
  return data;
};

// export const enrollIntoCourse = async (uid: string, cid: string) => {
//   const { data } = await axios.post(
//     `${HTTP_SERVER}/api/users/${uid}/courses/${cid}`,
//   );
//   return data;
// };

// export const unenrollFromCourse = async (uid: string, cid: string) => {
//   const { data } = await axios.delete(
//     `${HTTP_SERVER}/api/users/${uid}/courses/${cid}`,
//   );
//   return data;
// };

export const enrollIntoCourse = async (userId: string, courseId: string) => {
  const response = await axiosWithCredentials.post(
    `${USERS_API}/${userId}/courses/${courseId}`,
  );
  return response.data;
};

export const unenrollFromCourse = async (userId: string, courseId: string) => {
  const response = await axiosWithCredentials.delete(
    `${USERS_API}/${userId}/courses/${courseId}`,
  );
  return response.data;
};

export const findUsersForCourse = async (courseId: string) => {
  const response = await axios.get(`${COURSES_API}/${courseId}/users`);
  return response.data;
};

// new quizzes stuff below ----------------------------------------------------------------------------

export const findQuizzesForCourse = async (courseId: string) => {
  const { data } = await axios.get( `${COURSES_API}/${courseId}/quizzes` );
  return data;
};

export const createQuizForCourse = async (courseId: string, quiz: unknown) => {
  const { data } = await axiosWithCredentials.post( `${COURSES_API}/${courseId}/quizzes`, quiz );
  return data;
};

// too lazy for a workaround just make this a non mandatory var
export const updateQuiz = async (quiz: { _id: string, published?: boolean;}) => {
  const { data } = await axiosWithCredentials.put( `${QUIZZES_API}/${quiz._id}`, quiz );
  return data;
};

export const deleteQuiz = async (quizId: string) => {
  const { data } = await axiosWithCredentials.delete( `${QUIZZES_API}/${quizId}` );
  return data;
};

export const findMyQuizAttempt = async ( quizId: string, userId: string ) => {
  const { data } = await axiosWithCredentials.get( `${QUIZZES_API}/${quizId}/attempts/${userId}` );
  return data;
};

export const saveQuizAttempt = async ( quizId: string, attempt: any ) => {
  const { data } = await axiosWithCredentials.post( `${QUIZZES_API}/${quizId}/attempts`, attempt );
  return data;
};
