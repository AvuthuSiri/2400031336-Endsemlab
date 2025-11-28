import StudentPagination from "./Components/StudentPagination";

function App() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
        width: "100%",
        background: "#f2f2f2",
        padding: "20px",
      }}
    >
      <StudentPagination />
    </div>
  );
}

export default App;
