import React, { useState } from "react";
import Navbar from "./components/Navbar";
import StudentList from "./components/StudentList";
import StudentCard from "./components/StudentCard";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";
import initialStudents from "./data/students";
import "./App.css";

function App() {
  const [students, setStudents] = useState(initialStudents);

  const handleAddStudent = (newStudent) => {
    setStudents((prevStudents) => [newStudent, ...prevStudents]);
  };

  const handleDeleteStudent = (studentId) => {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== studentId)
    );
  };

  return (
    <div className="app">
      <ErrorBoundary>
        <Navbar totalStudents={students.length} />

        <main className="main-wrapper">
          <Home
            students={students}
            onAddStudent={handleAddStudent}
            onDeleteStudent={handleDeleteStudent}
          >
            <StudentList totalStudents={students.length}>
              {students.map((student) => (
                <ErrorBoundary key={student.id}>
                  <StudentCard
                    id={student.id}
                    name={student.name}
                    department={student.department}
                    cgpa={student.cgpa}
                    isActive={student.isActive}
                    onDelete={handleDeleteStudent}
                  />
                </ErrorBoundary>
              ))}
            </StudentList>
          </Home>
        </main>

        <footer className="footer">
          <p>
            Student Dashboard • React + Vite • Ostad Assignment Submission
          </p>
        </footer>
      </ErrorBoundary>
    </div>
  );
}

export default App;
