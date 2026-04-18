import { apiClient } from "./apiClient";

export const authApi = {
  teacherRegister(payload) {
    return apiClient("/api/auth/teacher/register", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  teacherLogin(payload) {
    return apiClient("/api/auth/teacher/login", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  studentLogin(payload) {
    return apiClient("/api/auth/student/login", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  me() {
    return apiClient("/api/auth/me");
  }
};
