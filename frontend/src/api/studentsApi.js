import { apiClient } from "./apiClient";

export const studentsApi = {
  create(payload) {
    return apiClient("/api/students", {
      method: "POST",
      body: JSON.stringify(payload)
    });
  },
  list(name = "", className = "") {
    const params = new URLSearchParams();
    if (name) params.set("name", name);
    if (className) params.set("className", className);
    return apiClient(`/api/students?${params.toString()}`);
  },
  getById(id) {
    return apiClient(`/api/students/${id}`);
  },
  update(id, payload) {
    return apiClient(`/api/students/${id}`, {
      method: "PUT",
      body: JSON.stringify(payload)
    });
  },
  remove(id) {
    return apiClient(`/api/students/${id}`, { method: "DELETE" });
  },
  me() {
    return apiClient("/api/students/me");
  }
};
