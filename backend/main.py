from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import load_data

app = FastAPI(title="AI SalesIQ API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:8080"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {"message": "AI SalesIQ API Running"}


@app.get("/dashboard")
def dashboard():

    df = load_data()

    return {
        "revenue": float(df["Sales"].sum()),
        "orders": int(len(df)),
        "customers": int(df["Customer_Name"].nunique()),
        "profit": float(df["Profit"].sum())
    }