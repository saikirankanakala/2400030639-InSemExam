import React, { useState } from 'react';
import './AttendanceTracker.css';

const students = [
  { id: 1, name: "Sai" },
  { id: 2, name: "Kiran" },
  { id: 3, name: "Akhil" },
  { id: 4, name: "Vardhan" },
  { id: 5, name: "Satish" }
];

function AttendanceTracker() {
  const [presentIds, setPresentIds] = useState([]);

  const toggleAttendance = (id) => {
    setPresentIds(prev =>
      prev.includes(id) ? prev.filter(sid => sid !== id) : [...prev, id]
    );
  };

  return (
    <div className="attendance-container">
      <h2 className="attendance-title">Attendance Tracker</h2>
      <div className="card-list">
        {students.map(student => (
          <div 
            className={`student-card ${presentIds.includes(student.id) ? 'present' : ''}`}
            key={student.id}
          >
            <label>
              <input
                type="checkbox"
                className="toggle-checkbox"
                checked={presentIds.includes(student.id)}
                onChange={() => toggleAttendance(student.id)}
              />
              <span className="custom-checkbox"></span>
              <span className="student-name">{student.name}</span>
            </label>
          </div>
        ))}
      </div>
      <div className="summary-bar">
        Total Present: <span className="present-count">{presentIds.length}</span> / {students.length}
      </div>
    </div>
  );
}

export default AttendanceTracker;
