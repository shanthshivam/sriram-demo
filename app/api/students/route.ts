import { NextRequest, NextResponse } from "next/server";
import { query } from "@/lib/db";

export type Student = {
  id: number;
  name: string;
  email: string;
  roll_number: string;
  course: string;
  year: string;
  phone: string | null;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
};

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

// GET /api/students?search=...
export async function GET(req: NextRequest) {
  const search = req.nextUrl.searchParams.get("search")?.trim();
  let rows: Student[];
  if (search) {
    const like = `%${search}%`;
    rows = await query<Student[]>(
      `SELECT * FROM students
       WHERE name LIKE :like OR email LIKE :like
          OR roll_number LIKE :like OR course LIKE :like
       ORDER BY created_at DESC`,
      { like }
    );
  } else {
    rows = await query<Student[]>(
      "SELECT * FROM students ORDER BY created_at DESC"
    );
  }
  return NextResponse.json(rows);
}

// POST /api/students
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const err = validate(body);
  if (err) return NextResponse.json({ error: err }, { status: 400 });

  try {
    const result: any = await query(
      `INSERT INTO students (name, email, roll_number, course, year, phone, status)
       VALUES (:name, :email, :roll_number, :course, :year, :phone, :status)`,
      {
        name: body.name.trim(),
        email: body.email.trim(),
        roll_number: body.roll_number.trim(),
        course: body.course.trim(),
        year: body.year.trim(),
        phone: body.phone?.trim() || null,
        status: body.status || "active",
      }
    );
    return NextResponse.json({ id: result.insertId }, { status: 201 });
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
