import { useState } from "react";
import "./StudentManagement.css";

function StudentManagement() {

  const [students,setStudents] = useState([]);

  const [name,setName] = useState("");
  const [roll,setRoll] = useState("");
  const [course,setCourse] = useState("");

  const [search,setSearch] = useState("");

  const addStudent = () => {

    if(!name || !roll || !course){
      alert("Fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      roll,
      course
    };

    setStudents([...students,newStudent]);

    setName("");
    setRoll("");
    setCourse("");
  };

  const deleteStudent = (id) => {
    setStudents(
      students.filter(student => student.id !== id)
    );
  };

  const filteredStudents =
    students.filter(student =>
      student.name
      .toLowerCase()
      .includes(search.toLowerCase())
    );

  return (

    <div className="dashboard">

      <h1> Student Management System</h1>

      <div className="counter-card">
        Total Students : {students.length}
      </div>

      <div className="form-box">

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Roll Number"
          value={roll}
          onChange={(e)=>setRoll(e.target.value)}
        />

        <input
          type="text"
          placeholder="Course"
          value={course}
          onChange={(e)=>setCourse(e.target.value)}
        />

        <button
          className="add-btn"
          onClick={addStudent}
        >
          Add Student
        </button>

      </div>

      <input
        className="search"
        type="text"
        placeholder="🔍 Search Student"
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
      />

      <div className="student-list">

        {
          filteredStudents.map(student => (

            <div
              className="student-card"
              key={student.id}
            >

              <h3>{student.name}</h3>

              <p>
                Roll : {student.roll}
              </p>

              <p>
                Course : {student.course}
              </p>

              <button
                className="delete-btn"
                onClick={()=>
                  deleteStudent(student.id)
                }
              >
                Delete
              </button>

            </div>

          ))
        }

      </div>

    </div>
  );
}

export default StudentManagement;