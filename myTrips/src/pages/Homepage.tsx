import PageNav from "../components/PageNav";

export default function Homepage() {
  return (
    <main className="min-h-screen">
      <PageNav />

      <section className="container-app flex min-h-[85vh] flex-col items-center justify-center py-24 text-center">
        <span className="mb-8 text-xs font-semibold uppercase tracking-[0.25em] text-primary">
          YOUR JOURNEYS, YOUR STORIES
        </span>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl lg:text-8xl">
          The world is full of places.
          <span className="mt-3 block text-primary">Make them memories.</span>
        </h1>

        <p className="mt-8 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
          A little corner of the internet to collect the places you've explored,
          revisit your favourite moments, and keep every adventure close.
        </p>
      </section>
    </main>
  );
}
