import { useEffect, useState } from "react";


function StudentTable({ students, searchQuery = "" }) {
  const [selectedGrade, setSelectedGrade] = useState("All");
  const [sortOrder, setSortOrder] = useState("none");
  const [currentPage, setCurrentPage] = useState(1);
const studentsPerPage = 10;
useEffect(() => {
  setCurrentPage(1);
}, [searchQuery, selectedGrade, sortOrder]);

  // Search and filter students
  const filteredStudents = students
    .filter((student) => {
      const matchesSearch =
        student.student_name
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        student.student_id
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesGrade =
        selectedGrade === "All" ||
        student.grade === selectedGrade;

      return matchesSearch && matchesGrade;
    })
    .sort((a, b) => {
      if (sortOrder === "high") {
        return Number(b.marks) - Number(a.marks);
      }

      if (sortOrder === "low") {
        return Number(a.marks) - Number(b.marks);
      }

      return 0;
    });

    const totalPages = Math.ceil(filteredStudents.length / studentsPerPage);

const startIndex = (currentPage - 1) * studentsPerPage;

const currentStudents = filteredStudents.slice(
  startIndex,
  startIndex + studentsPerPage
);

  return (
    <section className="table-section">
      <div className="table-heading">
        <div>
          <h2>Student Records</h2>
          <p>View and manage student academic records.</p>
        </div>

        {/* Grade filter */}
        <select
          value={selectedGrade}
          onChange={(e) => setSelectedGrade(e.target.value)}
        >
          <option value="All">All Grades</option>
          <option value="A">Grade A</option>
          <option value="B">Grade B</option>
          <option value="C">Grade C</option>
          <option value="D">Grade D</option>
          <option value="F">Grade F</option>
          <option value="AB">Absent</option>
        </select>

        {/* Marks sorting */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
        >
          <option value="none">Default Order</option>
          <option value="high">Marks: High to Low</option>
          <option value="low">Marks: Low to High</option>
        </select>
      </div>

      {/* Student records table */}
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Student ID</th>
              <th>Student Name</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Attendance</th>
              <th>Status</th>
              <th>Rank</th>
            </tr>
          </thead>

          <tbody>
            {currentStudents.map((student) => (
              <tr key={student.student_id}>
                <td>{student.student_id}</td>
                <td>{student.student_name}</td>
                <td>{student.marks}</td>

                <td>
                  <span
                    className={`grade-badge grade-${student.grade}`}
                  >
                    {student.grade}
                  </span>
                </td>

                <td>{student.attendance_percentage}%</td>
                <td>{student.attendance_status}</td>
                <td>{student.rank || "-"}</td>
              </tr>
            ))}

            {filteredStudents.length === 0 && (
              <tr>
                <td colSpan="7">No students found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="pagination">
  <button
    onClick={() => setCurrentPage((page) => Math.max(page - 1, 1))}
    disabled={currentPage === 1}
  >
    Previous
  </button>

  <span>
    Page {currentPage} of {totalPages || 1}
  </span>

  <button
    onClick={() =>
      setCurrentPage((page) => Math.min(page + 1, totalPages))
    }
    disabled={currentPage === totalPages || totalPages === 0}
  >
    Next
  </button>
</div>
    </section>
  );
}

export default StudentTable;
