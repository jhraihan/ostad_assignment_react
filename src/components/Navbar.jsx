import React from "react";
import { GraduationCap, Users } from "lucide-react";

const Navbar = ({ totalStudents = 0 }) => {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <div className="navbar-logo-icon">
            <GraduationCap size={28} />
          </div>
          <div className="navbar-brand-text">
            <h1 className="navbar-title">Student Dashboard</h1>
            <span className="navbar-subtitle">Academic Management Portal</span>
          </div>
        </div>

        <div className="navbar-stats">
          <div className="stats-pill">
            <Users size={18} className="stats-icon" />
            <span className="stats-label">Total Students:</span>
            <span className="stats-count" id="total-students-count">
              {totalStudents}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
