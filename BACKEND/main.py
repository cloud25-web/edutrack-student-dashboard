
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd

app = FastAPI()

# Allow React frontend to communicate with FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Read student data
df = pd.read_csv("data/student_final.csv")
df = df.fillna("")

@app.get("/")
def home():
    return {"message": "Student Performance API is running"}

@app.get("/students")
def get_students():
    return df.to_dict(orient="records")
