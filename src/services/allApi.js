import { axiosConfig } from "./axiosConfig";
import { baseUrl } from "./baseUrl";

// ADD STUDENT
export const addStudentApi = (data) => {
  return axiosConfig("POST", `${baseUrl}/student`, data);
};

// GET ALL STUDENTS
export const getStudentsApi = () => {
  return axiosConfig("GET", `${baseUrl}/getAllStudents`);
};

// UPDATE STUDENT
export const updateStudentApi = (id, data) => {
  return axiosConfig("PUT", `${baseUrl}/${id}/editStudent`, data);
};

// DELETE STUDENT
export const deleteStudentApi = (id) => {
  return axiosConfig("DELETE", `${baseUrl}/${id}/deleteStudent`);
};