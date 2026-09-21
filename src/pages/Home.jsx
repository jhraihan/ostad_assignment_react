import React from "react";
import BatchStatusNotice from "../components/BatchStatusNotice";
import StudentForm from "../components/StudentForm";

const Home = ({ students, onAddStudent, children }) => {
  return (
    <div className="dashboard-content">
      <section className="hero-banner">
        <div className="hero-text">
          <h2 className="hero-title">Academic Roster Management</h2>
          <p className="hero-description">
            Monitor, enroll, and manage student records with real-time academic
            evaluations and batch analytics.
          </p>
        </div>
      </section>

      <BatchStatusNotice totalStudents={students.length} />

      <StudentForm onAddStudent={onAddStudent} />

      {children}
    </div>
  );
};

export default Home;
