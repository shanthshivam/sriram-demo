import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";
import type { Student } from "../route";

function validate(body: any): string | null {
  if (!body?.name?.trim()) return "Name is required";
  if (!body?.email?.trim()) return "Email is required";
  if (!body?.roll_number?.trim()) return "Roll number is required";
  if (!body?.course?.trim()) return "Course is required";
  if (!body?.year?.trim()) return "Year is required";
  if (body.status && !["active", "inactive"].includes(body.status))
    return "Invalid status";
  return null;
}

// GET /api/students/:id
export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const rows = await query<Student[]>(
    "SELECT * FROM students WHERE id = :id",
    { id }
  );
  if (rows.length === 0)
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(rows[0]);
}

// PUT /api/students/:id
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await req.json().catch(() => ({}));
  const err = validate(body);
  if (err) return NextResponse.json({ error: err }, { status: 400 });

  try {
    const result: any = await query(
      `UPDATE students SET
         name = :name, email = :email, roll_number = :roll_number,
         course = :course, year = :year, phone = :phone, status = :status
       WHERE id = :id`,
      {
        id,
        name: body.name.trim(),
        email: body.email.trim(),
        roll_number: body.roll_number.trim(),
        course: body.course.trim(),
        year: body.year.trim(),
        phone: body.phone?.trim() || null,
        status: body.status || "active",
      }
    );
    if (result.affectedRows === 0)
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    if (e?.code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { error: "A student with this email or roll number already exists" },
        { status: 409 }
      );
    }
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}

// DELETE /api/students/:id
export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const result: any = await query("DELETE FROM students WHERE id = :id", {
    id,
  });
  if (result.affectedRows === 0)
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
