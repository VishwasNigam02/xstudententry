import { useRef } from "react";

function StudentList({ students, onRemove }) {
  const listRef = useRef(null);

  const handleRemove = (id) => {
    onRemove(id);
    // The clicked button disappears, so keep keyboard users at the list
    listRef.current.focus();
  };

  return (
    <section
      className="students"
      ref={listRef}
      tabIndex={-1}
      aria-label="Students"
    >
      {students.length === 0 ? (
        <p className="empty">No students added yet.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Age</th>
              <th scope="col">Grade</th>
              <td></td>
            </tr>
          </thead>
          <tbody>
            {students.map(({ id, name, age, grade }) => (
              <tr key={id}>
                <td className="student-name">{name}</td>
                <td>{age}</td>
                <td>{`Class ${grade}`}</td>
                <td>
                  <button
                    type="button"
                    className="remove-button"
                    aria-label={`Remove ${name}`}
                    onClick={() => handleRemove(id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default StudentList;
