import { useRef, useState } from "react";

const EMPTY_FORM = { name: "", age: "", grade: "" };
// Class 1 to Class 12
const GRADES = Array.from({ length: 12 }, (_, index) => String(index + 1));

function StudentForm({ onAdd }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const nameInputRef = useRef(null);

  // Each field's "name" attribute matches its key in the form state
  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prevForm) => ({ ...prevForm, [name]: value }));
  };

  const clearForm = () => {
    setForm(EMPTY_FORM);
    nameInputRef.current.focus();
  };

  // The browser checks the required fields before this runs
  const handleSubmit = (event) => {
    event.preventDefault();
    onAdd({ ...form, name: form.name.trim() });
    clearForm();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="fields">
        <label>
          Name
          <input
            ref={nameInputRef}
            type="text"
            name="name"
            placeholder="e.g. MS Dhoni"
            value={form.name}
            onChange={handleChange}
            pattern=".*\S.*"
            title="Enter the student's name"
            required
          />
        </label>
        <label>
          Age
          <input
            type="number"
            name="age"
            placeholder="e.g. 14"
            min="1"
            max="100"
            value={form.age}
            onChange={handleChange}
            required
          />
        </label>
        <label>
          Grade
          <select
            name="grade"
            value={form.grade}
            onChange={handleChange}
            required
          >
            <option value="">Select grade</option>
            {GRADES.map((grade) => (
              <option key={grade} value={grade}>
                {`Class ${grade}`}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="actions">
        <button type="submit" className="add-button">
          Add Student
        </button>
        <button type="button" className="clear-button" onClick={clearForm}>
          Clear
        </button>
      </div>
    </form>
  );
}

export default StudentForm;
