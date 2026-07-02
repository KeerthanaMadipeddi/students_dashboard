import pandas as pd
import mysql.connector

df = pd.read_csv(
r"C:\Users\keert\OneDrive\Desktop\student-data-dashboard\data\students.csv"
)

conn = mysql.connector.connect(
host="localhost",
user="root",
password="Keerthana@18",
database="student_dashboard"
)

cursor = conn.cursor()

for _, row in df.iterrows():

    cursor.execute("""
    INSERT INTO student_performance(

    Hours_Studied,
    Attendance,
    Parental_Involvement,
    Access_to_Resources,
    Extracurricular_Activities,
    Sleep_Hours,
    Previous_Scores,
    Motivation_Level,
    Internet_Access,
    Tutoring_Sessions

    )

VALUES(%s,%s,%s,%s,%s,%s,%s,%s,%s,%s)

""",

(

row["Hours_Studied"],
row["Attendance"],
row["Parental_Involvement"],
row["Access_to_Resources"],
row["Extracurricular_Activities"],
row["Sleep_Hours"],
row["Previous_Scores"],
row["Motivation_Level"],
row["Internet_Access"],
row["Tutoring_Sessions"]

))

conn.commit()

print("CSV imported successfully")

conn.close()