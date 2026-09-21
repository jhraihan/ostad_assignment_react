import React from "react";
import { Layers } from "lucide-react";
import {
  getBatchMessageIfElse,
  getBatchMessageSwitch,
  getBatchMessageTernary,
} from "../utils/batchUtils";

const BatchStatusNotice = ({ totalStudents }) => {
  const msgIfElse = getBatchMessageIfElse(totalStudents);
  const msgSwitch = getBatchMessageSwitch(totalStudents);
  const msgTernary = getBatchMessageTernary(totalStudents);

  const getStatusColorClass = (msg) => {
    if (msg === "No Students Found") return "status-badge-empty";
    if (msg === "Small Batch") return "status-badge-small";
    return "status-badge-large";
  };

  return (
    <section className="batch-status-panel">
      <div className="batch-status-header">
        <div className="batch-status-title-group">
          <Layers className="batch-icon" size={22} />
          <div>
            <h2 className="batch-title">Batch Capacity Status</h2>
            <p className="batch-subtitle">
              Calculated dynamically using three conditional rendering approaches
            </p>
          </div>
        </div>

        <div className="batch-primary-display">
          <span className={`batch-primary-pill ${getStatusColorClass(msgTernary)}`}>
            {msgTernary}
          </span>
          <span className="batch-count-detail">({totalStudents} enrolled)</span>
        </div>
      </div>

      <div className="approaches-grid">
        <div className="approach-card">
          <div className="approach-badge">Approach 1: if...else</div>
          <div className="approach-result">
            <span className="approach-label">Output:</span>
            <strong className="approach-value">"{msgIfElse}"</strong>
          </div>
          <pre className="approach-snippet">
            {`if (count === 0) return "No Students Found";
else if (count <= 5) return "Small Batch";
else return "Large Batch";`}
          </pre>
        </div>

        <div className="approach-card">
          <div className="approach-badge">Approach 2: switch statement</div>
          <div className="approach-result">
            <span className="approach-label">Output:</span>
            <strong className="approach-value">"{msgSwitch}"</strong>
          </div>
          <pre className="approach-snippet">
            {`switch (true) {
  case count === 0: return "No Students Found";
  case count <= 5: return "Small Batch";
  default: return "Large Batch";
}`}
          </pre>
        </div>

        <div className="approach-card">
          <div className="approach-badge">Approach 3: Ternary Operator</div>
          <div className="approach-result">
            <span className="approach-label">Output:</span>
            <strong className="approach-value">"{msgTernary}"</strong>
          </div>
          <pre className="approach-snippet">
            {`count === 0 ? "No Students Found"
  : count <= 5 ? "Small Batch"
  : "Large Batch"`}
          </pre>
        </div>
      </div>
    </section>
  );
};

export default BatchStatusNotice;
