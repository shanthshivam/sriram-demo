"use client";

import { useRouter } from "next/navigation";

export default function Topbar({ username }: { username: string }) {
  const router = useRouter();

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="topbar">
      <h1>🎓 Student Admin System</h1>
      <div className="right">
        <span>{username}</span>
        <button className="btn secondary sm" onClick={logout}>
          Log out
        </button>
      </div>
    </div>
  );
}
