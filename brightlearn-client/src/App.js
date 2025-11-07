import React, { useEffect, useState } from "react";
import { getCourses, registerUser } from "./services/api";

function App() {
  const [courses, setCourses] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getCourses();
        setCourses(data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchData();
  }, []);

  const handleRegister = async () => {
    try {
      const res = await registerUser({
        name: "John Doe",
        email: "john@example.com",
      });
      setMessage(res.message);
    } catch (error) {
      setMessage("Registration failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>BrightLearn 📚</h1>
      <h2>Available Courses</h2>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <strong>{course.title}</strong> — {course.category}
          </li>
        ))}
      </ul>

      <button onClick={handleRegister}>Register User</button>
      {message && <p>{message}</p>}
    </div>
  );
}

export default App;
