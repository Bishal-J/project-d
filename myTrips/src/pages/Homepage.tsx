import { NavLink } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageNav from "../components/PageNav";

export default function Homepage() {
  return (
    <main className="min-h-screen">
      <PageNav />

      <section className="container-app flex min-h-[calc(100svh-76px)] flex-col items-center justify-center py-24 text-center">
        {/* Eyebrow */}
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-8 bg-stamp" />
          <span className="text-meta text-stamp">
            Your journeys, your stories
          </span>
          <span className="h-px w-8 bg-stamp" />
        </div>

        {/* Heading */}
        <h1 className="max-w-4xl font-heading text-5xl font-semibold leading-[1.08] tracking-[-0.045em] text-foreground sm:text-6xl lg:text-[88px]">
          Every journey
          <br />
          <span className="text-primary">deserves a place.</span>
        </h1>

        {/* Description */}
        <p className="mt-8 max-w-lg text-[15px] leading-7 text-muted-foreground">
          Keep your favourite destinations, little discoveries, and travel
          memories together. A personal space for everywhere you've been and
          everywhere you're going.
        </p>

        {/* Actions */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <NavLink
            to="/login"
            className="group inline-flex items-center gap-3 rounded-lg bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary/90"
          >
            Start your journey
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </NavLink>

          <NavLink
            to="/product"
            className="rounded-lg border border-border bg-card px-7 py-3.5 text-sm font-medium text-foreground transition-colors duration-200 hover:border-primary/30 hover:bg-accent hover:text-primary"
          >
            Explore myTrips
          </NavLink>
        </div>

        {/* Footer detail */}
        <div className="mt-24 flex flex-col items-center gap-4">
          <span className="text-meta text-muted-foreground">
            A home for everywhere you've been
          </span>
        </div>
      </section>
    </main>
  );
}
