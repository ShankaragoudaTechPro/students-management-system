import React, { useState, useEffect } from "react";

function StudentForm({ addStudent, updateStudent, editingStudent }) {

  const [student,setStudent] = useState({
    name:"",
    email:"",
    age:""
  });

  useEffect(() => {
    if(editingStudent){
      setStudent(editingStudent);
    }
  },[editingStudent]);

  const handleChange = (e) => {

    setStudent({
      ...student,
      [e.target.name]:e.target.value
    });

  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if(!student.name || !student.email || !student.age){
      alert("All fields are required");
      return;
    }

    const emailPattern = /\S+@\S+\.\S+/;

    if(!emailPattern.test(student.email)){
      alert("Enter valid email");
      return;
    }

    if(editingStudent){
      updateStudent(student);
    }else{
      addStudent(student);
    }

    setStudent({
      name:"",
      email:"",
      age:""
    });

  };

  return (

    <form onSubmit={handleSubmit}>

      <div className="row g-3">

        <div className="col-md-4">

          <input
            className="form-control"
            name="name"
            placeholder="Student Name"
            value={student.name}
            onChange={handleChange}
          />

        </div>

        <div className="col-md-4">

          <input
            className="form-control"
            name="email"
            placeholder="Student Email"
            value={student.email}
            onChange={handleChange}
          />

        </div>

        <div className="col-md-2">

          <input
            className="form-control"
            name="age"
            placeholder="Age"
            value={student.age}
            onChange={handleChange}
          />

        </div>

        <div className="col-md-2">

          <button className="btn btn-success w-100">

            {editingStudent ? "Update" : "Add"}

          </button>

        </div>

      </div>

    </form>

  );

}

export default StudentForm;