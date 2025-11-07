// src/services/api.js
const API_URL = "http://localhost:5000/api";

export async function getCourses() {
  const res = await fetch(`${API_URL}/courses`);
  if (!res.ok) {
    throw new Error("Failed to fetch courses");
  }
  return res.json();
}

export async function registerUser(userData) {
  const res = await fetch(`${API_URL}/users/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });
  if (!res.ok) {
    throw new Error("User registration failed");
  }
  return res.json();
}
