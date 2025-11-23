import { useEffect, useState } from "react";
import { supabase } from "./supabase";
import "./App.css"; // เชื่อมต่อไฟล์ CSS หรูหรา

export default function App() {
  const [students, setStudents] = useState([]);
  const [fullname, setFullname] = useState("");
  const [major, setMajor] = useState("");
  const [year, setYear] = useState("");
  const [editingId, setEditingId] = useState(null);

  // --- Logic เดิม (Fetch, Add, Edit, Delete) ---
  async function fetchStudents() {
    const { data, error } = await supabase
      .from("students")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error) setStudents(data);
  }

  async function addStudent() {
    if (!fullname || !major || !year) return;
    const { error } = await supabase
      .from("students")
      .insert([{ fullname, major, year: Number(year) }]);
    if (!error) {
      resetForm();
      fetchStudents();
    }
  }

  async function saveEdit() {
    await supabase
      .from("students")
      .update({ fullname, major, year: Number(year) })
      .eq("id", editingId);
    resetForm();
    fetchStudents();
  }

  async function deleteStudent(id) {
    if (window.confirm("ยืนยันการลบข้อมูล?")) {
      await supabase.from("students").delete().eq("id", id);
      fetchStudents();
    }
  }

  function startEdit(s) {
    setEditingId(s.id);
    setFullname(s.fullname);
    setMajor(s.major);
    setYear(s.year);
  }

  function resetForm() {
    setEditingId(null);
    setFullname("");
    setMajor("");
    setYear("");
  }

  useEffect(() => {
    fetchStudents();
  }, []);

  // --- ส่วนแสดงผล (UI) ---
  return (
    <div className="app-container">
      {/* หัวข้อใช้ฟอนต์หรูหรา */}
      <h1>Student manager</h1>

      {/* การ์ดฟอร์ม */}
      <div className="student-form">
        <h2 className="form-title">
          {editingId ? "Edit Information" : "New Registration"}
        </h2>

        <div className="input-group">
          <input
            name="fullname"
            placeholder="Full Name (ชื่อ-นามสกุล)"
            value={fullname}
            onChange={(e) => setFullname(e.target.value)}
          />
          <input
            name="major"
            placeholder="Major (สาขาวิชา)"
            value={major}
            onChange={(e) => setMajor(e.target.value)}
          />
          <input
            name="year"
            type="number"
            placeholder="Year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />
        </div>

        {!editingId ? (
          <button className="btn-add" onClick={addStudent}>
            Confirm Registration
          </button>
        ) : (
          <div className="action-buttons">
            <button className="btn-save" onClick={saveEdit}>
              Update
            </button>
            <button className="btn-cancel" onClick={resetForm}>
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* รายการแสดงผล */}
      <ul className="student-list">
        {students.map((s) => (
          <li key={s.id} className="student-item">
            <div className="student-info">
              <span className="student-name">{s.fullname}</span>
              <div className="student-detail">
                <span>{s.major}</span>
                <span>YEAR {s.year}</span>
              </div>
            </div>
            <div className="item-actions">
              <button className="btn-edit" onClick={() => startEdit(s)}>
                Edit
              </button>
              <button
                className="btn-delete"
                onClick={() => deleteStudent(s.id)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>

      {/* Empty State แบบหรู */}
      {students.length === 0 && (
        <div className="empty-state">No records found in the database.</div>
      )}
    </div>
  );
}
