import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
    

      <div
        style={{
          minHeight: "100vh",
          background: "linear-gradient(135deg,#dbeafe,#bfdbfe)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div
          className="text-center p-5 shadow"
          style={{
            background: "white",
            borderRadius: "15px",
            maxWidth: "600px",
            width: "90%",
          }}
        >
          <h1 className="mb-3 text-primary">Student Management System</h1>

          <p className="text-muted">
            Manage student information easily. Add, update and delete student
            records using this system.
          </p>

          <div className="mt-4">
            <Link to="/studentform">
              <button className="btn btn-success me-3">
                Add Student
              </button>
            </Link>

            <Link to="/viewall">
              <button className="btn btn-secondary">
                View Students
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;