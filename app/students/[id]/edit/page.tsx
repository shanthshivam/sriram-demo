import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import { query } from "@/lib/db";
import Topbar from "@/app/components/Topbar";
import StudentForm from "@/app/components/StudentForm";
import type { Student } from "@/app/api/students/route";

export const dynamic = "force-dynamic";

export default async function EditStudentPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await getSession();

  const rows = await query<Student[]>(
    "SELECT * FROM students WHERE id = :id",
    { id }
  );
  if (rows.length === 0) notFound();
  const s = rows[0];

  return (
    <>
      <Topbar username={session?.username ?? "admin"} />
      <div className="container">
        <div className="row-between">
          <h2 style={{ margin: 0 }}>Edit Student</h2>
          <Link className="btn secondary" href="/">
            ← Back
          </Link>
        </div>
        <StudentForm
          id={s.id}
          initial={{
            name: s.name,
            email: s.email,
            roll_number: s.roll_number,
            course: s.course,
            year: s.year,
            phone: s.phone ?? "",
            status: s.status,
          }}
        />
      </div>
    </>
  );
}
