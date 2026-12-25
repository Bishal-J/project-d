import PageNav from "../components/PageNav";
import { Check, MapPin, Globe2, Camera, Heart, Sparkles } from "lucide-react";

const features = [
  { icon: MapPin, title: "Unlimited places" },
  { icon: Globe2, title: "Personal travel map" },
  { icon: Camera, title: "Photos and memories" },
  { icon: Heart, title: "Your own collection" },
];

export default function Pricing() {
  return (
    <main className="flex h-dvh flex-col overflow-hidden">
      <PageNav />

      <section className="container-app flex flex-1 flex-col items-center justify-center py-6">
        {/* Heading */}
        <div className="mb-8 text-center">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent px-3 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-primary">
            <Sparkles size={13} />
            Simple pricing
          </span>

          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            More memories.
            <span className="block text-primary">One simple price.</span>
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-sm leading-6 text-muted-foreground">
            Everything you need to collect and remember the places you've
            explored.
          </p>
        </div>

        {/* Pricing Card */}
        <div className="grid w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-card shadow-card md:grid-cols-2">
          {/* Price */}
          <div className="flex flex-col justify-center bg-secondary/50 p-7 sm:p-9">
            <span className="text-xs font-semibold tracking-widest text-muted-foreground">
              THE MYTRIPS PLAN
            </span>

            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-6xl font-semibold tracking-tight">$9</span>
              <span className="text-sm text-muted-foreground">/ month</span>
            </div>

            <p className="mt-3 text-sm text-muted-foreground">
              One plan. Everything included.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary">
              <Check size={17} />
              Simple monthly subscription
            </div>
          </div>

          {/* Features */}
          <div className="flex flex-col justify-center p-7 sm:p-9">
            <h2 className="text-base font-semibold">What's included</h2>

            <ul className="mt-6 space-y-5">
              {features.map(({ icon: Icon, title }) => (
                <li key={title} className="flex items-center gap-3">
                  <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-accent text-primary">
                    <Icon size={17} strokeWidth={1.8} />
                  </div>

                  <span className="text-sm font-medium">{title}</span>

                  <Check size={16} className="ml-auto text-primary" />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          No hidden fees. Just more room for your memories.
        </p>
      </section>
    </main>
  );
}
