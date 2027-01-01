import Map from "../components/Map";
import Sidebar from "../components/Sidebar";
import User from "../components/User";

export default function AppLayout() {
  return (
    <main className="flex h-dvh w-full overflow-hidden bg-background">
      {/* Sidebar */}
      <aside className="relative z-10 flex h-full w-[30%] min-w-75 max-w-105 shrink-0 flex-col border-r border-border bg-background">
        <Sidebar />
      </aside>

      {/* Map Workspace */}
      <section className="relative h-full min-w-0 flex-1 overflow-hidden bg-secondary">
        <Map />
        <User />
      </section>
    </main>
  );
}
