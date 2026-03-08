import React, { useState } from "react";
import { addStudentApi } from "../services/allApi";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const StudentForm = () => {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    course: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await addStudentApi(student);

    if (res.status === 201) {
      alert("Student added successfully");
    }

  } catch (error) {
    alert(error.response.data.message);
  }
};
  return (

    <>
    <Navbar/>
    <div style={{ padding: "30px",  margin:"20px"}}>

      <h2>Add Student</h2>

      <form className="bg-amber-300 p-4" 
       onSubmit={handleSubmit}>

        <input 
          type="text"
          placeholder="Student Name"
          name="name"
          value={student.name}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="email"
          placeholder="Email"
          name="email"
          value={student.email}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Phone"
          name="phone"
          value={student.phone}
          onChange={handleChange}
        />

        <br /><br />

        <input
          type="text"
          placeholder="Course"
          name="course"
          value={student.course}
          onChange={handleChange}
        />

        <br /><br />

        <button className="bg-success m-3 btn border" type="submit">Add Student</button>
        <Link to="/viewall">
              <button className="btn btn-secondary">
                View Students
              </button>
            </Link>
      </form>

    </div>
    </>
  );
};

export default StudentForm;