import React, { useState } from "react";
import { UserPlus, AlertCircle, Check } from "lucide-react";

const StudentForm = ({ onAddStudent }) => {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [cgpa, setCgpa] = useState("");
  const [isActive, setIsActive] = useState(true);

  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const departmentsList = [
    "Computer Science & Engineering (CSE)",
    "Electrical & Electronic Engineering (EEE)",
    "Software Engineering (SWE)",
    "Business Administration (BBA)",
    "English & Humanities",
    "Data Science & AI",
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");
    setSuccessMessage("");

    const trimmedName = name.trim();
    if (!trimmedName) {
      setError("Please provide the student's name.");
      return;
    }

    if (!department) {
      setError("Please select a department.");
      return;
    }

    const parsedCgpa = parseFloat(cgpa);
    if (isNaN(parsedCgpa) || parsedCgpa < 0.0 || parsedCgpa > 4.0) {
      setError("CGPA must be a valid number between 0.00 and 4.00.");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: trimmedName,
      department: department.split(" (")[0],
      cgpa: Number(parsedCgpa.toFixed(2)),
      isActive: Boolean(isActive),
    };

    onAddStudent(newStudent);

    setSuccessMessage(`Student "${trimmedName}" was added successfully!`);

    setName("");
    setDepartment("");
    setCgpa("");
    setIsActive(true);

    setTimeout(() => {
      setSuccessMessage("");
    }, 3500);
  };

  return (
    <div className="student-form-card">
      <div className="form-header">
        <div className="form-header-icon">
          <UserPlus size={22} />
        </div>
        <div>
          <h2 className="form-title">Enroll New Student</h2>
          <p className="form-subtitle">
            Fill in the details to add a new record to the dashboard
          </p>
        </div>
      </div>

      {error && (
        <div className="alert-message alert-error" role="alert">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {successMessage && (
        <div className="alert-message alert-success" role="status">
          <Check size={16} />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="student-form" noValidate>
        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="student-name" className="form-label">
              Student Name <span className="required-star">*</span>
            </label>
            <input
              id="student-name"
              type="text"
              className="form-input"
              placeholder="e.g. Ayesha Rahman"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="student-department" className="form-label">
              Department <span className="required-star">*</span>
            </label>
            <select
              id="student-department"
              className="form-select"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
            >
              <option value="">-- Choose Department --</option>
              {departmentsList.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="student-cgpa" className="form-label">
              CGPA (0.00 – 4.00) <span className="required-star">*</span>
            </label>
            <input
              id="student-cgpa"
              type="number"
              step="0.01"
              min="0.00"
              max="4.00"
              className="form-input"
              placeholder="e.g. 3.85"
              value={cgpa}
              onChange={(e) => setCgpa(e.target.value)}
              required
            />
          </div>

          <div className="form-group form-group-checkbox">
            <label className="checkbox-label" htmlFor="student-active">
              <input
                id="student-active"
                type="checkbox"
                className="form-checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              <span className="checkbox-text">
                Current Enrollment Status:{" "}
                <strong>{isActive ? "Active Student" : "Inactive / On Leave"}</strong>
              </span>
            </label>
          </div>
        </div>

        <div className="form-submit-row">
          <button type="submit" className="btn btn-primary submit-btn">
            <UserPlus size={18} />
            <span>Add Student to Dashboard</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
