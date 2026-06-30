import Link from "next/link";
import { getSession } from "@/lib/auth";
import Topbar from "@/app/components/Topbar";
import StudentForm from "@/app/components/StudentForm";

export default async function NewStudentPage() {
  const session = await getSession();
  return (
    <>
      <Topbar username={session?.username ?? "admin"} />
      <div className="container">
        <div className="row-between">
          <h2 style={{ margin: 0 }}>Add Student</h2>
          <Link className="btn secondary" href="/">
            ← Back
          </Link>
        </div>
        <StudentForm />
      </div>
    </>
  );
}
