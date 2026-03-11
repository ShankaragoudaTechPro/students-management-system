import React, { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";

function App() {

  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);
  const [search, setSearch] = useState("");

  // Load students from localStorage
  useEffect(() => {
    const savedStudents = localStorage.getItem("students");
    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    }
  }, []);

  // Save students whenever list changes
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Add student
  const addStudent = (student) => {
    const newStudent = { ...student, id: Date.now() };
    setStudents([...students, newStudent]);
  };

  // Delete student
  const deleteStudent = (id) => {
    setStudents(students.filter((s) => s.id !== id));
  };

  // Update student
  const updateStudent = (updatedStudent) => {
    setStudents(
      students.map((s) => (s.id === updatedStudent.id ? updatedStudent : s))
    );
    setEditingStudent(null);
  };

  const filteredStudents = students.filter(
    (student) =>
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
            style={{ width: "250px" }}
            placeholder="Search student..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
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