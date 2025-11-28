import React, { useState } from "react";

function StudentPagination() {
  const students = Array.from({ length: 60 }, (_, i) => `Student ${i + 1}`);

  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 10;

  const startIndex = (currentPage - 1) * studentsPerPage;
  const currentStudents = students.slice(startIndex, startIndex + studentsPerPage);

  const totalPages = Math.ceil(students.length / studentsPerPage);

  return (
    <div
      style={{
        width: "380px",
        padding: "30px",
        background: "white",
        borderRadius: "16px",
        boxShadow: "0 0 15px rgba(0,0,0,0.15)",
        margin: "auto",
      }}
    >
      {/* Main Title */}
      <h2 style={{ textAlign: "center", marginBottom: "5px", color: "#222" }}>
        Student Records
      </h2>

      {/* Small Page Info */}
      <p
        style={{
          textAlign: "center",
          marginBottom: "20px",
          color: "#666",
          fontSize: "14px",
        }}
      >
        Page {currentPage} of {totalPages}
      </p>

      {/* Student List */}
      {currentStudents.map((student, index) => (
        <div
          key={index}
          style={{
            padding: "12px 20px",
            marginBottom: "10px",
            borderRadius: "8px",
            backgroundColor: "#f5f5f5",
            fontSize: "16px",
            fontWeight: "500",
            color: "#222",
          }}
        >
          {student}
        </div>
      ))}

      {/* Buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "20px",
        }}
      >
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((p) => p - 1)}
          style={{
            padding: "10px 20px",
            background: "#007bff",
            border: "none",
            borderRadius: "8px",
            color: "white",
            cursor: "pointer",
            opacity: currentPage === 1 ? 0.5 : 1,
          }}
        >
          Previous
        </button>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((p) => p + 1)}
          style={{
            padding: "10px 20px",
            background: "#007bff",
            border: "none",
            borderRadius: "8px",
            color: "white",
            cursor: "pointer",
            opacity: currentPage === totalPages ? 0.5 : 1,
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default StudentPagination;
