from flask import Flask,request,jsonify
from flask_cors import CORS
import psycopg2

app = Flask(__name__)
CORS(app)

conn = psycopg2.connect(
  dbname="blood_db",
  user="postgres",
  password="1234",
  host="localhost"
)
cur = conn.cursor()

@app.route("/register",methods=["POST"])
def register():
  d = request.json
  cur.execute(
    "INSERT INTO students VALUES (%s,%s,%s,%s,%s,%s,%s,%s)",
    (d["student_id"],d["name"],d["age"],d["gender"],
     d["email"],d["phone"],d["branch"],d["blood_group"])
  )
  conn.commit()
  return "ok"

@app.route("/students")
def students():
  branch = request.args.get("branch","")
  blood = request.args.get("blood","")
  cur.execute(
    "SELECT * FROM students WHERE branch ILIKE %s AND blood_group ILIKE %s",
    (f"%{branch}%",f"%{blood}%")
  )
  rows = cur.fetchall()
  return jsonify([
    {"student_id":r[0],"name":r[1],"branch":r[6],"blood_group":r[7]}
    for r in rows
  ])

@app.route("/delete/<id>",methods=["DELETE"])
def delete(id):
  cur.execute("DELETE FROM students WHERE student_id=%s",(id,))
  conn.commit()
  return "deleted"

app.run(debug=True)
