import PageNav from "../components/PageNav";
import { MapPin, Camera, Globe2, Compass } from "lucide-react";

const highlights = [
  {
    icon: MapPin,
    title: "Collect places",
    description: "Save every city, destination, and hidden gem.",
  },
  {
    icon: Camera,
    title: "Capture memories",
    description: "Keep photos and notes from every adventure.",
  },
  {
    icon: Globe2,
    title: "Explore your world",
    description: "See all the places you've visited in one place.",
  },
];

export default function Product() {
  return (
    <main className="flex h-dvh flex-col overflow-hidden">
      <PageNav />

      <section className="container-app flex flex-1 flex-col items-center justify-center py-6">
        {/* Heading */}
        <div className="mb-12 max-w-3xl text-center">
          <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-primary">
            <Compass size={13} />
            About myTrips
          </span>

          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            Not just places.
            <span className="block text-primary">Stories worth keeping.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            Your personal space to collect the places you've explored and keep
            the memories that make every journey special.
          </p>
        </div>

        {/* Features */}
        <div className="grid w-full max-w-4xl gap-4 sm:grid-cols-3">
          {highlights.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-xl border border-border bg-card p-6 shadow-card transition-base hover:-translate-y-1 hover:shadow-card-hover"
            >
              <div className="flex size-11 items-center justify-center rounded-lg bg-accent text-primary">
                <Icon size={21} strokeWidth={1.8} />
              </div>

              <h2 className="mt-5 text-base font-semibold">{title}</h2>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {description}
              </p>
            </article>
          ))}
        </div>

        {/* Closing */}
        <p className="mt-10 flex items-center gap-2 text-xs font-medium text-muted-foreground">
          <span>Made for your adventures</span>
          <span className="text-primary">♥</span>
        </p>
      </section>
    </main>
  );
}
