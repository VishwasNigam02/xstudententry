import { useRef, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const nextId = useRef(1);

  const addStudent = (student) => {
    const newStudent = { ...student, id: nextId.current };
    nextId.current += 1;
    setStudents((prevStudents) => [...prevStudents, newStudent]);
  };

  const removeStudent = (id) => {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== id)
    );
  };

  return (
    <main className="card">
      <h1>Student Entry Form</h1>
      <p className="subtitle">Add students and review the list below.</p>
      <StudentForm onAdd={addStudent} />
      <StudentList students={students} onRemove={removeStudent} />
    </main>
  );
}

export default App;
