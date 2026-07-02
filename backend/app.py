from flask import Flask, jsonify, render_template
from flask_cors import CORS
import mysql.connector

app = Flask(__name__)
CORS(app)

def get_connection():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="Keerthana@18",
        database="student_dashboard"
    )
@app.route("/")
def home():
    return render_template("index.html")
@app.route("/students")

def students():

    conn = get_connection()

    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
    SELECT *
    FROM student_performance
    LIMIT 100
    """)

    data = cursor.fetchall()

    conn.close()

    return jsonify(data)


@app.route("/analytics")

def analytics():

    conn = get_connection()

    cursor = conn.cursor(dictionary=True)

    cursor.execute("""
    SELECT
    AVG(Hours_Studied) avg_hours,
    AVG(Attendance) avg_attendance,
    AVG(Previous_Scores) avg_previous
    FROM student_performance
    """)

    data = cursor.fetchone()

    conn.close()

    return jsonify(data)


if __name__ == "__main__":

    app.run(debug=True)