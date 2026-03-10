import React from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

function StudentTable({students,deleteStudent,setEditingStudent}) {

  return (

    <table className="table table-striped table-hover">

      <thead className="table-dark">

        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Actions</th>
        </tr>

      </thead>

      <tbody>

        {students.map(student => (

          <tr key={student.id}>

            <td>{student.name}</td>
            <td>{student.email}</td>
            <td>{student.age}</td>

            <td>

              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => setEditingStudent(student)}
              >
                <FaEdit/>
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => {

                  if(window.confirm("Delete this student?")){
                    deleteStudent(student.id);
                  }

                }}
              >
                <FaTrash/>
              </button>

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  );

}

export default StudentTable;