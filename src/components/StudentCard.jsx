import React, { useState } from "react";
import {
  Trash2,
  BookOpen,
  Award,
  CheckCircle,
  XCircle,
  Bomb,
} from "lucide-react";

const StudentCard = ({
  id,
  name,
  department,
  cgpa,
  isActive,
  onDelete,
}) => {
  const [shouldCrash, setShouldCrash] = useState(false);

  if (shouldCrash) {
    throw new Error(
      `Intentional demonstration error in StudentCard for: ${name} (ID: ${id})`
    );
  }

  const initials = name
    ? name
        .split(" ")
        .map((n) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "ST";

  return (
    <div className={`student-card ${isActive ? "is-active" : "is-inactive"}`}>
      <div className="card-header">
        <div className="student-avatar-group">
          <div className="student-avatar">{initials}</div>
          <div>
            <h3 className="student-name">{name}</h3>
            <div className="student-department">
              <BookOpen size={14} className="department-icon" />
              <span>{department}</span>
            </div>
          </div>
        </div>

        <div className="card-actions">
          <button
            type="button"
            className="btn-icon btn-crash"
            title="Simulate Error to test Error Boundary"
            onClick={() => setShouldCrash(true)}
            aria-label="Simulate crash"
          >
            <Bomb size={15} />
            <span className="btn-crash-text">Test Crash</span>
          </button>

          <button
            type="button"
            className="btn-icon btn-delete"
            title="Delete Student"
            onClick={() => onDelete(id)}
            aria-label={`Delete ${name}`}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="card-body">
        <div className="metric-row">
          <span className="metric-label">CGPA:</span>
          <span
            className={`metric-value ${
              cgpa >= 3.5 ? "cgpa-high" : cgpa >= 3.0 ? "cgpa-mid" : "cgpa-low"
            }`}
          >
            {Number(cgpa).toFixed(2)}
          </span>
        </div>

        <div className="metric-row">
          <span className="metric-label">Status:</span>
          <span
            className={
              isActive
                ? "status-badge status-active"
                : "status-badge status-inactive"
            }
          >
            {isActive ? (
              <>
                <CheckCircle size={13} className="status-badge-icon" />
                Active
              </>
            ) : (
              <>
                <XCircle size={13} className="status-badge-icon" />
                Inactive
              </>
            )}
          </span>
        </div>

        {cgpa >= 3.75 && (
          <div className="honor-badge-container">
            <span className="honor-badge">
              <Award size={14} className="honor-icon" />
              Dean's Honor List (Top Tier)
            </span>
          </div>
        )}

        <div className="standing-wrapper">
          <span className="standing-label">Academic Evaluation:</span>
          {(() => {
            if (cgpa >= 3.8) {
              return (
                <span className="standing-pill standing-outstanding">
                  🌟 Outstanding (Summa Cum Laude)
                </span>
              );
            } else if (cgpa >= 3.5) {
              return (
                <span className="standing-pill standing-merit">
                  ✨ High Merit (Magna Cum Laude)
                </span>
              );
            } else if (cgpa >= 3.0) {
              return (
                <span className="standing-pill standing-good">
                  📘 Good Academic Standing
                </span>
              );
            } else {
              return (
                <span className="standing-pill standing-warning">
                  ⚠️ Academic Probation Support
                </span>
              );
            }
          })()}
        </div>
      </div>
    </div>
  );
};

export default StudentCard;
