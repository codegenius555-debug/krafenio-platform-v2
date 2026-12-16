import type { Metadata } from "next";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Workspace login — KRAFENIO",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <main id="main" className="section">
      <div className="container" style={{ maxWidth: 560 }}>
        <div className="eyebrow">KRAFENIO WORKSPACE</div>
        <h1>Welcome back.</h1>
        <div className="panel">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
