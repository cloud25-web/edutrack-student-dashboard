
import { Trophy } from "lucide-react";

function Rankings({ students }) {
  const topStudents = students
    .filter((student) => student.attendance_status === "Present")
    .sort((a, b) => Number(b.marks) - Number(a.marks))
    .slice(0, 5);

  return (
    <section className="rankings-section">
      <div className="rankings-heading">
        <div>
          <h2>Top Performing Students</h2>
          <p>Students with the highest marks in the class.</p>
        </div>
        <Trophy size={24} color="#C45132" />
      </div>

      <div className="rankings-list">
        {topStudents.map((student) => (
          <div className="ranking-row" key={student.student_id}>
            <div className="ranking-student">
              <span className="ranking-number">
                #{student.rank}
              </span>

              <div>
                <strong>{student.student_name}</strong>
                <small>{student.student_id}</small>
              </div>
            </div>

            <div className="ranking-marks">
              <strong>{student.marks}</strong>
              <small>Marks</small>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Rankings;
