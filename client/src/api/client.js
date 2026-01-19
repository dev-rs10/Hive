const API_BASE = "http://localhost:3000/api";

export function getAuthHeaders() {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export { API_BASE };
