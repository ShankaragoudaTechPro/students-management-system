import React, { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {

const API_URL = "http://localhost:4000/students";

  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [search, setSearch] = useState("");

  const fetchStudents = () => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setStudents(data));
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const addStudent = (student) => {

    fetch(API_URL,{
      method:"POST",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(student)
    })
    .then(res => res.json())
    .then(() => fetchStudents());

  };

  const deleteStudent = (id) => {

    fetch(`${API_URL}/${id}`,{
      method:"DELETE"
    })
    .then(() => fetchStudents());

  };

  const updateStudent = (student) => {

    fetch(`${API_URL}/${student.id}`,{
      method:"PUT",
      headers:{
        "Content-Type":"application/json"
      },
      body:JSON.stringify(student)
    })
    .then(() => {
      setEditingStudent(null);
      fetchStudents();
    });

  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  );

  return (

<div className="container py-5" style={{ maxWidth: "900px" }}>
      <h2 className="text-center mb-4 fw-bold text-primary">
        Student Management Dashboard
      </h2>

      {/* Add Student */}

      <div className="card shadow-sm mb-4">

        <div className="card-header bg-primary text-white">
          Add Student
        </div>

        <div className="card-body">

          <StudentForm
            addStudent={addStudent}
            updateStudent={updateStudent}
            editingStudent={editingStudent}
          />

        </div>

      </div>


      {/* Student Table */}

      <div className="card shadow-sm">

        <div className="card-header d-flex justify-content-between align-items-center">

          <h5 className="mb-0">Students List</h5>

          <input
            className="form-control"
            style={{width:"250px"}}
            placeholder="Search student..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
          />

        </div>

        <div className="card-body">

          <StudentTable
            students={filteredStudents}
            deleteStudent={deleteStudent}
            setEditingStudent={setEditingStudent}
          />

        </div>

      </div>

    </div>

  );

}

export default App;