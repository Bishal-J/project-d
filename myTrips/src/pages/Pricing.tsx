import { NavLink } from "react-router-dom";
import PageNav from "../components/PageNav";

export default function Pricing() {
  return (
    <main className="min-h-screen">
      <PageNav />

      <section className="container-app flex min-h-[calc(100svh-76px)] flex-col items-center justify-center py-24 text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
          SIMPLE PRICING
        </span>

        <h1 className="mt-7 text-4xl font-medium leading-tight tracking-[-0.045em] sm:text-6xl">
          Every memory,
          <span className="block text-primary">worth keeping.</span>
        </h1>

        <p className="mt-6 text-sm text-muted-foreground sm:text-base">
          All your journeys, one little place.
        </p>

        <div className="mt-12 flex items-baseline justify-center gap-2">
          <span className="text-7xl font-medium tracking-[-0.06em] sm:text-8xl">
            $9
          </span>
          <span className="text-sm text-muted-foreground">/ month</span>
        </div>

        <NavLink
          to="/login"
          className="mt-9 inline-flex min-w-52 items-center justify-center rounded-lg bg-primary px-8 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Get started
        </NavLink>
      </section>
    </main>
  );
}
