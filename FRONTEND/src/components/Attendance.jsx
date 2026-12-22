
import { useState } from "react";

function Attendance({ students }) {
  const [showAll, setShowAll] = useState(false);

  const lowAttendanceStudents = students.filter(
    (student) => Number(student.attendance_percentage) < 75
  );

  const eligibleStudents = students.filter(
    (student) => Number(student.attendance_percentage) >= 75
  );

  const averageAttendance =
    students.length > 0
      ? (
          students.reduce(
            (total, student) =>
              total + Number(student.attendance_percentage),
            0
          ) / students.length
        ).toFixed(2)
      : "0.00";

  const displayedStudents = showAll
    ? lowAttendanceStudents
    : lowAttendanceStudents.slice(0, 5);

  return (
    <section className="attendance-section">
      <div className="attendance-heading">
        <div>
          <h2>Attendance Analysis</h2>
          <p>Monitor attendance and student eligibility.</p>
        </div>
      </div>

      <div className="attendance-summary">
        <div className="attendance-card">
          <span>Average Attendance</span>
          <h2>{averageAttendance}%</h2>
        </div>

        <div className="attendance-card">
          <span>Eligible Students</span>
          <h2>{eligibleStudents.length}</h2>
        </div>

        <div className="attendance-card">
          <span>Low Attendance</span>
          <h2>{lowAttendanceStudents.length}</h2>
        </div>
      </div>

      <div className="low-attendance-card">
        <div className="low-attendance-heading">
          <div>
            <h3>Students Below 75%</h3>
            <p>These students need attendance improvement.</p>
          </div>

          <button onClick={() => setShowAll(!showAll)}>
            {showAll ? "Show Less" : "View All"}
          </button>
        </div>

        {displayedStudents.map((student) => (
          <div className="attendance-row" key={student.student_id}>
            <div>
              <strong>{student.student_name}</strong>
              <small>{student.student_id}</small>
            </div>

            <span className="attendance-warning">
              {student.attendance_percentage}%
            </span>
          </div>
        ))}

        {lowAttendanceStudents.length === 0 && (
          <p>All students meet the attendance requirement.</p>
        )}
      </div>
    </section>
  );
}

export default Attendance;
