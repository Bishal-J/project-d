import { NavLink } from "react-router-dom";
import PageNav from "../components/PageNav";

export default function Homepage() {
  return (
    <main className="min-h-screen">
      <PageNav />

      <section className="container-app flex min-h-[calc(100svh-76px)] flex-col items-center justify-center py-28 text-center">
        <span className="mb-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
          YOUR JOURNEYS, YOUR STORIES
        </span>

        <h1 className="max-w-4xl text-5xl font-medium leading-[1.08] tracking-[-0.055em] sm:text-6xl lg:text-[88px]">
          Every journey
          <br />
          <span className="text-primary">deserves a place.</span>
        </h1>

        <p className="mt-7 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
          Keep your favourite destinations, little discoveries, and travel
          memories together. Your personal space for every journey.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <NavLink
            to="/login"
            className="rounded-lg bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Start your journey
          </NavLink>

          <NavLink
            to="/product"
            className="px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:text-primary"
          >
            Explore myTrips
          </NavLink>
        </div>

        <div className="mt-20 flex items-center gap-3 text-xs text-muted-foreground">
          <span className="h-px w-8 bg-border" />
          A home for everywhere you've been
          <span className="h-px w-8 bg-border" />
        </div>
      </section>
    </main>
  );
}
