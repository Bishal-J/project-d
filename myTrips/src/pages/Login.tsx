import { useState } from "react";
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
        <div className="w-full max-w-sm">
          <h1 className="mb-9 text-center text-3xl font-medium tracking-tight">
            Login to myTrips
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium">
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
                className="h-12 w-full rounded-lg border border-input bg-card px-4 text-sm outline-none transition-base placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-medium"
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
                className="h-12 w-full rounded-lg border border-input bg-card px-4 text-sm outline-none transition-base placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/10"
              />
            </div>

            <button
              type="submit"
              className="flex h-12 w-full items-center justify-center rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Login
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
