// src/services/courseService.js
import api from "../api";

export const getCourses = async () => {
  const res = await api.get("/courses");
  return res.data;
};

export const getCourse = async (id) => {
  const res = await api.get(`/courses/${id}`);
  return res.data;
};

export const createCourse = async (courseData) => {
  const res = await api.post("/courses", courseData);
  return res.data;
};
