import api from "../api";

export const getMentors = async () => {
  const res = await api.get("/mentors");
  return res.data;
};

export const createMentor = async (mentorData) => {
  const res = await api.post("/mentors", mentorData);
  return res.data;
};
