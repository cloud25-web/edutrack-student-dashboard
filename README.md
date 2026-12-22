# EduTrack – Student Performance & Attendance Dashboard

EduTrack is a student performance and attendance analytics dashboard designed to help monitor academic progress, analyze attendance patterns, and identify top-performing students through interactive visualizations.

The project combines Python-based data processing, SQL database operations, a FastAPI backend, and a React frontend to present student information in a clear and organized dashboard.

## Project Objectives

- Analyze student academic performance.
- Monitor student attendance.
- Calculate grades based on marks.
- Identify students with low attendance.
- Generate student rankings.
- Present important academic statistics through interactive charts and tables.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Data processing |
| Pandas | Data cleaning and manipulation |
| FastAPI | Backend API |
| React.js | Frontend development |
| Vite | Frontend development server |
| Recharts | Data visualization |
| Oracle Live SQL | Database management and SQL queries |
| Git & GitHub | Version control and project hosting |

## Features

### 1. Overview
- Total student count
- Pass percentage
- Average marks
- Absent student count
- Low-attendance count

### 2. Performance Analysis
- Grade distribution visualization
- Marks and performance analysis

### 3. Attendance Analysis
- Present and absent student statistics
- Average attendance
- Identification of students with attendance below 75%

### 4. Student Rankings
- Student ranking based on marks
- Dense ranking to handle tied marks
- Identification of top performers

### 5. Student Records
- Complete student records table
- Search by student name or ID
- Filter by grade
- Sort by marks
- Pagination

## Project Structure

```text
data-project/
│
├── BACKEND/
│   ├── data/
│   │   ├── student_marks.csv
│   │   ├── student_attendance.csv
│   │   ├── student_final.csv
│   │   └── insert_data.sql
│   │
│   ├── python/
│   │   └── data_cleaning.py
│   │
│   ├── main.py
│   └── requirements.txt
│
├── FRONTEND/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── index.css
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Data Processing Workflow

1. Student marks and attendance datasets are loaded using Python and Pandas.
2. Data cleaning and processing are performed.
3. The datasets are combined to generate the final student dataset.
4. SQL operations are used for database management, grade assignment, and analytical queries.
5. FastAPI provides student data through backend API endpoints.
6. React fetches the data and displays it through dashboard components.

## Grading Criteria

| Marks | Grade |
|---|---|
| 80 and above | A |
| 70–79 | B |
| 60–69 | C |
| 40–59 | D |
| Below 40 | F |
| Absent | AB |

**Additional rules:**
- Passing marks: 40
- Minimum required attendance: 75%
- Absent students are excluded from the pass percentage calculation.
- Dense ranking is used for students with equal marks.

## Installation and Setup

### Prerequisites
- Python 3
- Node.js and npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/cloud25-web/edutrack-student-dashboard.git
cd edutrack-student-dashboard
```

### 2. Start the Backend

```bash
cd BACKEND
python -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload
```

The backend runs at:

`http://127.0.0.1:8000`

API documentation:

`http://127.0.0.1:8000/docs`

### 3. Start the Frontend

Open another terminal:

```bash
cd FRONTEND
npm install
npm run dev
```

Vite will display the local frontend URL in the terminal.

## Expected Dashboard Results

The current dataset contains:

- Total Students: 30
- Present Students: 29
- Absent Students: 1
- Passed Students: 27
- Failed Students: 2
- Pass Percentage: 93.10%
- Students with Low Attendance: 8

## Future Scope

- Student login and authentication
- Automated report generation
- Historical academic performance tracking
- Additional analytical insights

## Author

**EduTrack – Student Performance & Attendance Dashboard**

Developed as an academic data analytics project.

GitHub Repository: https://github.com/cloud25-web/edutrack-student-dashboard