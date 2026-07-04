import sqlite3
import pandas as pd
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent
DATABASE = BASE_DIR / "sales.db"


def get_connection():
    return sqlite3.connect(DATABASE)


def load_data():
    connection = get_connection()

    df = pd.read_sql("SELECT * FROM sales", connection)

    connection.close()

    df["Order_Date"] = pd.to_datetime(df["Order_Date"])

    return df