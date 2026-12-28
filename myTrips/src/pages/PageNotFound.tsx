import { Link } from "react-router-dom";
import { ArrowLeft, Compass, MapPin } from "lucide-react";

import PageNav from "../components/PageNav";

export default function PageNotFound() {
  return (
    <main className="min-h-screen bg-background">
      <PageNav />

      <section className="container-app flex min-h-[75vh] items-center justify-center py-20">
        <div className="w-full max-w-lg text-center">
          {/* Illustration */}
          <div className="relative mx-auto mb-8 flex size-24 items-center justify-center rounded-full border border-border bg-card">
            <Compass size={42} strokeWidth={1} className="text-primary" />

            <span className="absolute -right-1 -top-1 flex size-8 items-center justify-center rounded-full border border-border bg-background text-stamp">
              <MapPin size={15} strokeWidth={1.5} />
            </span>
          </div>

          {/* Error Code */}
          <span className="text-meta text-stamp">ERROR / 404</span>

          <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tighter text-foreground sm:text-5xl">
            Looks like you've
            <br />
            <span className="text-primary">lost your way.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-sm text-sm leading-7 text-muted-foreground">
            We couldn't find the destination you're looking for. It may have
            been moved or doesn't exist.
          </p>

          {/* Navigation */}
          <div className="mt-8 flex justify-center">
            <Link
              to="/"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-primary bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary/90"
            >
              <ArrowLeft size={15} strokeWidth={1.5} />
              Back to home
            </Link>
          </div>

          <p className="mt-10 text-meta text-muted-foreground">
            EVERY JOURNEY STARTS SOMEWHERE
          </p>
        </div>
      </section>
    </main>
  );
}
