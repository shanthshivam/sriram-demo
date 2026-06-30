"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export type StudentInput = {
  name: string;
  email: string;
  roll_number: string;
  course: string;
  year: string;
  phone: string;
  status: "active" | "inactive";
};

const empty: StudentInput = {
  name: "",
  email: "",
  roll_number: "",
  course: "",
  year: "",
  phone: "",
  status: "active",
};

export default function StudentForm({
  id,
  initial,
}: {
  id?: number;
  initial?: Partial<StudentInput>;
}) {
  const router = useRouter();
  const [form, setForm] = useState<StudentInput>({ ...empty, ...initial });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const isEdit = id != null;

  function set<K extends keyof StudentInput>(key: K, value: StudentInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      const res = await fetch(
        isEdit ? `/api/students/${id}` : "/api/students",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Failed to save");
        return;
      }
      router.push("/");
      router.refresh();
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="card">
      {error && <div className="error">{error}</div>}
      <form className="student-form" onSubmit={handleSubmit}>
        <div className="full">
          <label htmlFor="name">Full Name *</label>
          <input
            id="name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="email">Email *</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="roll">Roll Number *</label>
          <input
            id="roll"
            value={form.roll_number}
            onChange={(e) => set("roll_number", e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="course">Course *</label>
          <input
            id="course"
            value={form.course}
            onChange={(e) => set("course", e.target.value)}
            placeholder="e.g. B.Tech CSE"
            required
          />
        </div>
        <div>
          <label htmlFor="year">Year / Grade *</label>
          <input
            id="year"
            value={form.year}
            onChange={(e) => set("year", e.target.value)}
            placeholder="e.g. 2nd Year"
            required
          />
        </div>
        <div>
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            value={form.phone}
            onChange={(e) => set("phone", e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="status">Status</label>
          <select
            id="status"
            value={form.status}
            onChange={(e) =>
              set("status", e.target.value as "active" | "inactive")
            }
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
        <div className="form-actions">
          <button className="btn" type="submit" disabled={saving}>
            {saving ? "Saving…" : isEdit ? "Update Student" : "Create Student"}
          </button>
          <Link className="btn secondary" href="/">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
