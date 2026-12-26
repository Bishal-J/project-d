import Map from "../components/Map";
import Sidebar from "../components/Sidebar";

export default function AppLayout() {
  return (
    <main className="flex h-dvh w-full overflow-hidden bg-background">
      <aside className="flex h-full w-[30%] min-w-75 max-w-105 flex-col">
        <Sidebar />
      </aside>

      <section className="h-full min-w-0 flex-1">
        <Map />
      </section>
    </main>
  );
}
