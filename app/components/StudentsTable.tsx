"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type Student = {
  id: number;
  name: string;
  email: string;
  roll_number: string;
  course: string;
  year: string;
  phone: string | null;
  status: "active" | "inactive";
};

export default function StudentsTable({ initial }: { initial: Student[] }) {
  const router = useRouter();
  const [students, setStudents] = useState<Student[]>(initial);
  const [search, setSearch] = useState("");
  const [deletingId, setDeletingId] = useState<number | null>(null);

  async function runSearch(value: string) {
    setSearch(value);
    const res = await fetch(
      `/api/students?search=${encodeURIComponent(value)}`
    );
    if (res.ok) setStudents(await res.json());
  }

  async function handleDelete(id: number, name: string) {
    if (!confirm(`Delete student "${name}"? This cannot be undone.`)) return;
    setDeletingId(id);
    const res = await fetch(`/api/students/${id}`, { method: "DELETE" });
    if (res.ok) {
      setStudents((prev) => prev.filter((s) => s.id !== id));
    } else {
      alert("Failed to delete student");
    }
    setDeletingId(null);
    router.refresh();
  }

  return (
    <div className="card">
      <div className="row-between">
        <input
          placeholder="Search by name, email, roll no, course…"
          value={search}
          onChange={(e) => runSearch(e.target.value)}
          style={{ maxWidth: 360 }}
        />
        <Link className="btn" href="/students/new">
          + Add Student
        </Link>
      </div>

      {students.length === 0 ? (
        <div className="empty">
          {search ? "No students match your search." : "No students yet. Add your first student."}
        </div>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Roll No</th>
              <th>Email</th>
              <th>Course</th>
              <th>Year</th>
              <th>Phone</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.roll_number}</td>
                <td>{s.email}</td>
                <td>{s.course}</td>
                <td>{s.year}</td>
                <td>{s.phone || "—"}</td>
                <td>
                  <span className={`badge ${s.status}`}>{s.status}</span>
                </td>
                <td>
                  <div className="actions">
                    <Link className="btn secondary sm" href={`/students/${s.id}/edit`}>
                      Edit
                    </Link>
                    <button
                      className="btn danger sm"
                      onClick={() => handleDelete(s.id, s.name)}
                      disabled={deletingId === s.id}
                    >
                      {deletingId === s.id ? "…" : "Delete"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
