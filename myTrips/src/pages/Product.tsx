import { NavLink } from "react-router-dom";
import { ArrowRight, Bookmark, MapPin, Globe2 } from "lucide-react";
import PageNav from "../components/PageNav";

export default function Product() {
  return (
    <main className="min-h-screen">
      <PageNav />

      <section className="container-app py-24 sm:py-32">
        {/* Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-8 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-stamp" />
            <span className="text-meta text-stamp">About myTrips</span>
            <span className="h-px w-8 bg-stamp" />
          </div>

          <h1 className="font-heading text-4xl font-semibold leading-[1.12] tracking-[-0.045em] text-foreground sm:text-6xl">
            Not just places.
            <span className="mt-2 block text-primary">
              Stories worth keeping.
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-[15px] leading-7 text-muted-foreground">
            A personal space for everywhere you've been, everything you've
            discovered, and the memories that make every journey special.
          </p>
        </div>

        {/* Closing */}
        <div className="mt-24 flex flex-col items-center text-center">
          <NavLink
            to="/login"
            className="group mt-6 inline-flex items-center gap-3 rounded-lg bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary/90"
          >
            Start your journey
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-200 group-hover:translate-x-1"
            />
          </NavLink>

          <span className="mt-8 text-meta text-muted-foreground">
            Made for the journeys that matter
          </span>
        </div>
      </section>
    </main>
  );
}
