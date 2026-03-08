import React, { useEffect, useState } from "react";
import { getStudentsApi, deleteStudentApi } from "../services/allApi";
import Navbar from "../components/Navbar";

function ViewStudents() {

  const [students, setStudents] = useState([]);

  const getStudents = async () => {
  try {
    const res = await getStudentsApi();
    console.log("students response =", res);
    setStudents(res.data);
  } catch (err) {
    console.log("fetch error =", err);
    setStudents([]);
  }
};

  const handleDelete = async (id) => {
    try {
      
       const res=  await deleteStudentApi(id);
    if(res.status==200){
      alert("sucessfuly deleted")
      getStudents();
    }
    } catch (error) {
      console.log(error)
    }
  
  };

  useEffect(() => {
    getStudents();
  }, []);

  return (
    <>
      <Navbar />

      <div style={{ padding: "30px" }}>
        <h2>All Students</h2>

        <table border="1" cellPadding="10" width="100%">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Course</th>
              <th>Phone</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {students.length > 0 ? (
              students.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                  <td>{item.course}</td>
                  <td>{item.phone}</td>

                  <td>
                    <button
                      style={{
                        background: "red",
                        color: "white",
                        border: "none",
                        padding: "6px 10px",
                        cursor: "pointer",
                        margin:4
                      }}
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </button>
                  
                
                  
                  </td>
                 
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No Students Found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default ViewStudents;