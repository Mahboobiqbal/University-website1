"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, LockKeyhole, ShieldCheck } from "lucide-react";

type Role = "superadmin" | "department" | "faculty";

const ROLES: { id: Role; title: string; description: string; demoEmail: string }[] = [
  {
    id: "superadmin",
    title: "Super Admin",
    description: "University-wide portal administration and oversight.",
    demoEmail: "superadmin@demo.local",
  },
  {
    id: "department",
    title: "Department Admin",
    description: "Manage department programs, faculty and announcements.",
    demoEmail: "department@demo.local",
  },
  {
    id: "faculty",
    title: "Faculty",
    description: "View courses, research profile and student guidance tools.",
    demoEmail: "faculty@demo.local",
  },
];

export default function PortalLoginPage() {
  const [role, setRole] = React.useState<Role>("superadmin");
  const [email, setEmail] = React.useState(ROLES[0].demoEmail);
  const [password, setPassword] = React.useState("demo1234");
  const [signedIn, setSignedIn] = React.useState(false);

  const selectedRole = ROLES.find((item) => item.id === role)!;

  const chooseRole = (nextRole: Role) => {
    setRole(nextRole);
    setEmail(ROLES.find((item) => item.id === nextRole)!.demoEmail);
    setSignedIn(false);
  };

  return (
    <main className="page-header-space min-h-screen bg-paper px-5 pb-16 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
          Role-based access · Phase 1 demo
        </p>
        <h1 className="mt-2 text-3xl font-semibold text-charcoal md:text-4xl">Portal login</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ink-soft">
          This is a design demonstration only — it does not authenticate against university
          systems. Choose a role to preview the portal dashboard.
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-3">
            {ROLES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => chooseRole(item.id)}
                aria-pressed={role === item.id}
                className={`flex w-full items-start gap-3 rounded-lg border p-4 text-left transition-colors ${
                  role === item.id
                    ? "border-brand bg-brand/5"
                    : "border-line bg-white hover:border-brand"
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <ShieldCheck aria-hidden="true" size={19} />
                </span>
                <span>
                  <span className="block font-semibold text-charcoal">{item.title}</span>
                  <span className="mt-1 block text-sm text-ink-soft">{item.description}</span>
                </span>
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-line bg-white p-5 sm:p-7">
            {signedIn ? (
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-green">
                  Demo session active
                </p>
                <h2 className="mt-3 text-xl font-semibold text-charcoal">
                  {selectedRole.title} dashboard
                </h2>
                <p className="mt-3 leading-7 text-ink-soft">
                  Signed in as <strong className="font-semibold text-charcoal">{email}</strong>.
                  This preview shows how each role would be routed after authentication.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/decision-desk"
                    className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-hover"
                  >
                    Open Decision Desk <ArrowRight aria-hidden="true" size={16} />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSignedIn(false)}
                    className="rounded-lg border border-line px-5 py-2.5 text-sm font-medium text-charcoal hover:border-brand hover:text-brand"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setSignedIn(true);
                }}
              >
                <h2 className="text-xl font-semibold text-charcoal">Sign in to the portal</h2>
                <label className="mt-6 block text-sm font-medium text-charcoal">
                  Email
                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="mt-2 w-full rounded-lg border border-line bg-white px-4 py-2.5 font-normal outline-none focus:border-brand"
                  />
                </label>
                <label className="mt-4 block text-sm font-medium text-charcoal">
                  Password
                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    className="mt-2 w-full rounded-lg border border-line bg-white px-4 py-2.5 font-normal outline-none focus:border-brand"
                  />
                </label>
                <button
                  type="submit"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-hover"
                >
                  <LockKeyhole aria-hidden="true" size={16} /> Sign in (demo)
                </button>
                <p className="mt-4 text-xs text-ink-soft">
                  Demo credentials are pre-filled. No data is sent or stored.
                </p>
              </form>
            )}
          </div>
        </div>

        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-brand hover:underline"
        >
          <ArrowLeft aria-hidden="true" size={16} /> Back to public portal
        </Link>
      </div>
    </main>
  );
}
