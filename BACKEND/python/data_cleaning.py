
import pandas as pd

# Load both datasets
marks = pd.read_csv("../data/student_marks.csv")
attendance = pd.read_csv("../data/student_attendance.csv")

# Merge using student_id
df = pd.merge(marks, attendance, on="student_id")

# Handle absent marks
df["marks"] = df["marks"].fillna(0)

# Categorize grades
def calculate_grade(marks, status):
    if status == "Absent":
        return "AB"
    elif marks >= 80:
        return "A"
    elif marks >= 70:
        return "B"
    elif marks >= 60:
        return "C"
    elif marks >= 40:
        return "D"
    else:
        return "F"

df["grade"] = df.apply(
    lambda row: calculate_grade(
        row["marks"], row["attendance_status"]
    ), axis=1
)

# Check attendance
df["attendance_flag"] = df["attendance_percentage"].apply(
    lambda x: "Low Attendance" if x < 75 else "Eligible"
)

# Calculate rank (ties receive the same rank)
df["rank"] = df["marks"].where(
    df["attendance_status"] != "Absent"
).rank(method="dense", ascending=False)

# Save cleaned dataset
df.to_csv("../data/student_final.csv", index=False)

print("Data merged and cleaned successfully!")
print(df.head(10))
