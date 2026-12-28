export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <span className="size-5 animate-spin rounded-full border-2 border-border border-t-primary" />

      <span className="text-meta text-muted-foreground">
        Loading destinations
      </span>
    </div>
  );
}
