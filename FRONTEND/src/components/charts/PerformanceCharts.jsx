
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";



const COLORS = ["#172B4D", "#C45132", "#D89B75", "#7186A5", "#B8C5D6"];

function PerformanceCharts({ students })  {

  const presentStudents = students.filter(
  (student) => student.attendance_status === "Present"
);

  const gradeData = ["A", "B", "C", "D", "F"].map((grade) => ({
  grade,
  students: presentStudents.filter(
    (student) => student.grade === grade
  ).length,
}));

const marksData = [
  { range: "0–39", min: 0, max: 39 },
  { range: "40–59", min: 40, max: 59 },
  { range: "60–79", min: 60, max: 79 },
  { range: "80–100", min: 80, max: 100 },
].map((range) => ({
  range: range.range,
  students: presentStudents.filter((student) => {
    const marks = Number(student.marks);
    return marks >= range.min && marks <= range.max;
  }).length,
}));
  return (
    <section className="charts-grid">
      <div className="chart-card">
        <h3>Grade Distribution</h3>
        <p>Students grouped by academic grade</p>

        <ResponsiveContainer width="100%" height={280}>
          <PieChart>
            <Pie
              data={gradeData}
              dataKey="students"
              nameKey="grade"
              cx="50%"
              cy="50%"
              outerRadius={95}
              label
            >
              {gradeData.map((entry, index) => (
                <Cell key={entry.grade} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-card">
        <h3>Marks Distribution</h3>
        <p>Number of students in each marks range</p>

        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={marksData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="range" />
            <YAxis allowDecimals={false} />
            <Tooltip />
            <Bar dataKey="students" fill="#C45132" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

export default PerformanceCharts;
