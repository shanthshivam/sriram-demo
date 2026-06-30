import { getSession } from "@/lib/auth";
import { query } from "@/lib/db";
import Topbar from "./components/Topbar";
import StudentsTable from "./components/StudentsTable";
import type { Student } from "./api/students/route";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const session = await getSession();
  let students: Student[] = [];
  let dbError = false;

  try {
    students = await query<Student[]>(
      "SELECT * FROM students ORDER BY created_at DESC"
    );
  } catch {
    dbError = true;
  }

  return (
    <>
      <Topbar username={session?.username ?? "admin"} />
      <div className="container">
        {dbError ? (
          <div className="error">
            Could not connect to the database. Check your <code>.env.local</code>{" "}
            settings and run <code>npm run db:init</code>.
          </div>
        ) : (
          <StudentsTable initial={students} />
        )}
      </div>
    </>
  );
}
