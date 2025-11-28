import React, { useReducer } from "react";

/*
  Simple Student Attendance Tracker (single-file App.jsx)
  - uses useReducer with actions: MARK_PRESENT, MARK_ABSENT, TOGGLE, RESET
  - Shows control buttons and a final attendance table
*/

const initialStudents = [
  { id: 1, name: "Aarav", status: "absent" },
  { id: 2, name: "Bhavya", status: "absent" },
  { id: 3, name: "Chirag", status: "absent" },
  { id: 4, name: "Divya", status: "absent" },
];

const MARK_PRESENT = "MARK_PRESENT";
const MARK_ABSENT = "MARK_ABSENT";
const TOGGLE = "TOGGLE";
const RESET = "RESET";

function reducer(state, action) {
  switch (action.type) {
    case MARK_PRESENT:
      return state.map((s) =>
        s.id === action.payload ? { ...s, status: "present" } : s
      );
    case MARK_ABSENT:
      return state.map((s) =>
        s.id === action.payload ? { ...s, status: "absent" } : s
      );
    case TOGGLE:
      return state.map((s) =>
        s.id === action.payload
          ? { ...s, status: s.status === "present" ? "absent" : "present" }
          : s
      );
    case RESET:
      return initialStudents.map((s) => ({ ...s, status: "absent" }));
    default:
      return state;
  }
}

export default function App() {
  const [students, dispatch] = useReducer(reducer, initialStudents);

  const presentCount = students.filter((s) => s.status === "present").length;
  const absentCount = students.length - presentCount;

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1 style={{ marginBottom: 12 }}>Student Attendance Tracker</h1>

      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16 }}>
        <div style={{ padding: "6px 10px", background: "#f0f0f0", borderRadius: 6 }}>
          Total: {students.length}
        </div>
        <div style={{ padding: "6px 10px", background: "#e6ffed", borderRadius: 6 }}>
          Present: {presentCount}
        </div>
        <div style={{ padding: "6px 10px", background: "#ffecec", borderRadius: 6 }}>
          Absent: {absentCount}
        </div>

        <div style={{ marginLeft: "auto" }}>
          <button
            onClick={() => dispatch({ type: RESET })}
            style={{ padding: "6px 10px", borderRadius: 6, background: "#ffd966", border: "none", cursor: "pointer" }}
          >
            RESET
          </button>
        </div>
      </div>

      {/* Attendance table */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ textAlign: "left", background: "#fafafa" }}>
            <th style={thStyle}>ID</th>
            <th style={thStyle}>Student</th>
            <th style={thStyle}>Status</th>
            <th style={{ ...thStyle, textAlign: "center" }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id} style={{ borderTop: "1px solid #eee" }}>
              <td style={tdStyle}>{student.id}</td>
              <td style={tdStyle}>{student.name}</td>
              <td style={tdStyle}>{student.status}</td>
              <td style={{ ...tdStyle, textAlign: "center" }}>
                <button
                  onClick={() => dispatch({ type: MARK_PRESENT, payload: student.id })}
                  style={{
                    marginRight: 8,
                    padding: "6px 10px",
                    borderRadius: 6,
                    border: "1px solid #2ecc71",
                    background: student.status === "present" ? "#2ecc71" : "#f0fff4",
                    color: student.status === "present" ? "white" : "black",
                    cursor: "pointer"
                  }}
                >
                  MARK PRESENT
                </button>

                <button
                  onClick={() => dispatch({ type: MARK_ABSENT, payload: student.id })}
                  style={{
                    marginRight: 8,
                    padding: "6px 10px",
                    borderRadius: 6,
                    border: "1px solid #e74c3c",
                    background: student.status === "absent" ? "#e74c3c" : "#fff5f5",
                    color: student.status === "absent" ? "white" : "black",
                    cursor: "pointer"
                  }}
                >
                  MARK ABSENT
                </button>

                <button
                  onClick={() => dispatch({ type: TOGGLE, payload: student.id })}
                  title="Toggle"
                  style={{
                    padding: "6px 8px",
                    borderRadius: 6,
                    border: "1px solid #3498db",
                    background: "#f0f8ff",
                    cursor: "pointer"
                  }}
                >
                  ↺
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Final attendance snapshot */}
      <div style={{ marginTop: 26 }}>
        <h2 style={{ marginBottom: 8 }}>Final Attendance List</h2>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr style={{ textAlign: "left", background: "#fafafa" }}>
              <th style={thStyle}>#</th>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Attendance</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id} style={{ borderTop: "1px solid #eee" }}>
                <td style={tdStyle}>{s.id}</td>
                <td style={tdStyle}>{s.name}</td>
                <td style={tdStyle}>{s.status === "present" ? "Present" : "Absent"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// small shared styles used above
const thStyle = { padding: "10px 8px", fontWeight: 600, borderBottom: "1px solid #ddd" };
const tdStyle = { padding: "10px 8px", verticalAlign: "middle" };
