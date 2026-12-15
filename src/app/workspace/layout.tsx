import Link from "next/link";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";

const allowedWorkspaceRoles = ["SUPER_ADMIN", "ADMIN", "HR_MANAGER", "PROJECT_MANAGER", "TEAM_LEAD"];
const links = [
  ["Overview", "/workspace"],
  ["Employees", "/workspace/employees"],
  ["Departments", "/workspace/departments"],
  ["Clients", "/workspace/clients"],
  ["Projects", "/workspace/projects"],
  ["Tasks", "/workspace/tasks"],
  ["Jobs", "/workspace/jobs"],
  ["Documents", "/workspace/documents"],
  ["Users", "/workspace/users"],
];

export default async function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  const hasWorkspaceAccess = user.roles.includes("SUPER_ADMIN") || user.roles.some((role) => allowedWorkspaceRoles.includes(role));

  if (!hasWorkspaceAccess && user.roles.includes("CLIENT")) redirect("/portal");
  if (!hasWorkspaceAccess) redirect("/unauthorized");

  return (
    <div className="workspace">
      <aside className="sidebar">
        <Link className="brand" href="/">KRAFENIO<span>.</span></Link>
        <p className="eyebrow" style={{ marginTop: 28 }}>COMPANY WORKSPACE</p>
        {links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        {user.roles.includes("SUPER_ADMIN") || user.roles.includes("ADMIN")
          ? <Link href="/workspace/inquiries">Website inquiries</Link>
          : null}
      </aside>
      <div>
        <header className="topbar"><strong>KRAFENIO Workspace</strong><span>{user.name} · {user.roles.join(", ")}</span></header>
        <main className="workspace-content">{children}</main>
      </div>
    </div>
  );
}
