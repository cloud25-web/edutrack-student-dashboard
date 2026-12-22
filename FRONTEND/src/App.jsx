import StudentTable from "./components/studentTable";
import Rankings from "./components/Rankings";
import Attendance from "./components/Attendance";
import { useEffect, useState } from "react";
import { getStudents } from "./api/studentApi";

import {
  Users,
  GraduationCap,
  UserX,
  ChartNoAxesCombined,
  AlertTriangle
} from "lucide-react";

import Sidebar from "./components/sidebar";
import Header from "./components/header";
import StatCard from "./components/statecard";
import PerformanceCharts from "./components/charts/PerformanceCharts";

import "./App.css";

function App() {
  // Store student data
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [activePage, setActivePage] = useState("Overview");
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch data from FastAPI
  useEffect(() => {
    getStudents()
      .then((data) => {
        setStudents(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching students:", error);
         setError("Unable to load student data. Please check if the backend is running.");
        setLoading(false);
      });
  }, []);

  // Calculate dashboard statistics
  const totalStudents = students.length;

  const presentStudents = students.filter(
    (student) => student.attendance_status === "Present"
  ).length;

  const absentStudents = students.filter(
    (student) => student.attendance_status === "Absent"
  ).length;

  const passedStudents = students.filter(
    (student) =>
      student.attendance_status === "Present" &&
      Number(student.marks) >= 40
  ).length;

  const passPercentage =
    presentStudents > 0
      ? ((passedStudents / presentStudents) * 100).toFixed(2)
      : "0.00";

  const averageMarks =
  presentStudents > 0
    ? (
        students
          .filter(
            (student) => student.attendance_status === "Present"
          )
          .reduce(
            (total, student) => total + Number(student.marks),
            0
          ) / presentStudents
      ).toFixed(1)
    : "0.0";

  const lowAttendance = students.filter(
    (student) => Number(student.attendance_percentage) < 75
  ).length;

  // Show loading message
  if (loading) {
    return <p>Loading student data...</p>;
  }

  if (error) {
  return <p>{error}</p>;
}

  return (
    <div className="app-layout">
      <Sidebar
  activePage={activePage}
  onNavigate={setActivePage}
/>

      <main className="main-content">
        <Header
  activePage={activePage}
  searchQuery={searchQuery}
  setSearchQuery={setSearchQuery}
/>

{activePage === "Overview" && (
  <>
    <section className="stats-grid">
      <StatCard
        title="Total Students"
        value={totalStudents}
        description="Students enrolled"
        icon={Users}
        color="navy"
      />

      <StatCard
        title="Pass Percentage"
        value={`${passPercentage}%`}
        description={`${passedStudents} students passed`}
        icon={GraduationCap}
        color="rust"
      />

      <StatCard
  title="Average Marks"
  value={averageMarks}
  description="Average among present students"
  icon={ChartNoAxesCombined}
  color="navy"
/>

      <StatCard
        title="Absent Students"
        value={absentStudents}
        description="No marks recorded"
        icon={UserX}
        color="navy"
      />

      <StatCard
        title="Low Attendance"
        value={lowAttendance}
        description="Below 75% attendance"
        icon={AlertTriangle}
        color="rust"
      />
    </section>

    <PerformanceCharts students={students} />
  </>
)}

{activePage === "Performance" && (
  <PerformanceCharts students={students} />
)}

{activePage === "Attendance" && (
  <Attendance students={students} />
)}

{activePage === "Rankings" && (
  <Rankings students={students} />
)}

{activePage === "Students" && (
  <StudentTable
    students={students}
    searchQuery={searchQuery}
  />
)}
      </main>
    </div>
  );
}

export default App;
