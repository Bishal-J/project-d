import { useState } from "react";
import { ArrowRight } from "lucide-react";
import PageNav from "../components/PageNav";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Authentication logic goes here
  }

  return (
    <main className="min-h-screen">
      <PageNav />

      <section className="container-app flex min-h-[calc(100svh-76px)] flex-col items-center justify-center py-20">
        <div className="w-full max-w-100">
          {/* Header */}
          <div className="mb-9 text-center">
            <span className="text-meta text-stamp">
              Your travel journal awaits
            </span>

            <h1 className="mt-4 font-heading text-3xl font-semibold tracking-[-0.04em] text-foreground">
              Welcome back.
            </h1>

            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Sign in to revisit your journeys and memories.
            </p>
          </div>

          {/* Login Form */}
          <div className="rounded-xl border border-border bg-card p-6 sm:p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-[13px] font-medium text-foreground"
                >
                  Email address
                </label>

                <input
                  type="email"
                  id="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm outline-none transition-base placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-[13px] font-medium text-foreground"
                >
                  Password
                </label>

                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 w-full rounded-lg border border-input bg-background px-3.5 text-sm outline-none transition-base placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary/90"
              >
                Sign in
                <ArrowRight
                  size={16}
                  strokeWidth={1.5}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </form>
          </div>

          {/* Footer */}
          <p className="mt-8 text-center text-meta text-muted-foreground">
            A home for everywhere you've been
          </p>
        </div>
      </section>
    </main>
  );
}
