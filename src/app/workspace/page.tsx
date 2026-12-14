import Link from "next/link";
import { requireRole } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function Workspace() {
  await requireRole(["SUPER_ADMIN", "ADMIN", "HR_MANAGER", "PROJECT_MANAGER", "TEAM_LEAD"]);
  const [employees, projects, jobs, apps, tasks] = await Promise.all([
    db.employee.count(),
    db.project.count({ where: { status: "ACTIVE" } }),
    db.job.count({ where: { status: "OPEN" } }),
    db.application.count(),
    db.task.count({ where: { status: { not: "DONE" } } }),
  ]);
  const stats = [["Employees", employees], ["Active projects", projects], ["Open jobs", jobs], ["Applications", apps], ["Open tasks", tasks]] as const;
  return <>
    <div className="eyebrow">COMPANY OPERATIONS</div>
    <h1>Workspace overview</h1>
    <p className="muted">A management view of people, projects, delivery, and recruitment.</p>
    <div className="stats">{stats.map(([name, value]) => <div className="stat" key={name}><strong>{value}</strong>{name}</div>)}</div>
    <div className="grid-3">
      {[["People", "/workspace/employees"], ["Projects", "/workspace/projects"], ["Job openings", "/workspace/jobs"]].map(([name, href]) => <Link className="card" href={href} key={href}><h3>{name}</h3><p>Open {name.toLowerCase()} management.</p></Link>)}
    </div>
  </>;
}
