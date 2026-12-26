import { NavLink } from "react-router-dom";
import PageNav from "../components/PageNav";

const highlights = [
  {
    number: "01",
    title: "Collect places",
    description:
      "Save the cities you've visited, the destinations you love, and the hidden gems you discover along the way.",
  },
  {
    number: "02",
    title: "Keep memories",
    description:
      "Bring your journeys to life with photos, personal notes, and the little details worth remembering.",
  },
  {
    number: "03",
    title: "See your world",
    description:
      "Look back on everywhere you've been and see your travel experiences come together in one place.",
  },
];

export default function Product() {
  return (
    <main className="min-h-screen">
      <PageNav />

      <section className="container-app py-24 sm:py-32">
        {/* Introduction */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
            ABOUT MYTRIPS
          </span>

          <h1 className="mt-7 text-4xl font-medium leading-[1.12] tracking-[-0.045em] sm:text-6xl">
            Not just places.
            <span className="mt-2 block text-primary">
              Stories worth keeping.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
            A personal space for everywhere you've been, everything you've
            discovered, and the memories that make every journey special.
          </p>
        </div>

        {/* Features */}
        <div className="mx-auto mt-24 grid max-w-5xl border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-border">
          {highlights.map(({ number, title, description }) => (
            <article key={number} className="px-6 py-9 sm:px-8 sm:py-10">
              <span className="text-xs font-medium tracking-wider text-primary">
                {number}
              </span>

              <h2 className="mt-7 text-lg font-medium tracking-tight">
                {title}
              </h2>

              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                {description}
              </p>
            </article>
          ))}
        </div>

        {/* Closing */}
        <div className="mt-20 flex flex-col items-center text-center">
          <p className="text-sm text-muted-foreground">
            Your adventures deserve to be remembered.
          </p>

          <NavLink
            to="/login"
            className="mt-6 rounded-lg bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Start your journey
          </NavLink>
        </div>
      </section>
    </main>
  );
}
