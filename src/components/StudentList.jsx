import React from "react";
import { Users, AlertCircle } from "lucide-react";

const StudentList = ({ children, totalStudents = 0 }) => {
  return (
    <section className="student-list-section">
      <div className="section-header">
        <div className="section-title-group">
          <Users size={22} className="section-icon" />
          <h2 className="section-title">Enrolled Students</h2>
        </div>
        <span className="section-badge">
          {totalStudents} {totalStudents === 1 ? "Record" : "Records"}
        </span>
      </div>

      {totalStudents === 0 ? (
        <div className="empty-state-card">
          <div className="empty-icon-wrapper">
            <AlertCircle size={36} />
          </div>
          <h3 className="empty-title">No Students Found</h3>
          <p className="empty-description">
            There are currently no students in the dashboard roster.
            Use the enrollment form above to add your first student record!
          </p>
        </div>
      ) : (
        <div className="student-grid" id="student-cards-grid">
          {children}
        </div>
      )}
    </section>
  );
};

export default StudentList;
