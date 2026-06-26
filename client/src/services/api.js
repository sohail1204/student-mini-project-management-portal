import axios from "axios";

const api = axios.create({
  baseURL: "https://student-mini-project-management-portal.onrender.com",
});

export default api;