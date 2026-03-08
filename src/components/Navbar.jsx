import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div
      style={{
        background: "black",
        padding: "15px",
        color: "white",
        textAlign: "center",
        fontSize: "22px",
      }}
    >
      <Link to="/" style={{ textDecoration: "none", color: "white" }}>
        <h1>Student Management</h1>
      </Link>
    </div>
  );
}

export default Navbar;