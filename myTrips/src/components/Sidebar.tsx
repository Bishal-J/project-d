import { Outlet } from "react-router-dom";
import AppNav from "./AppNav";

export default function Sidebar() {
  return (
    <div className="flex h-full flex-col border-r border-border bg-card">
      <AppNav />

      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6">
        <Outlet />
      </div>

      <footer className="border-t border-border px-6 py-4">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()} myTrips
        </p>
      </footer>
    </div>
  );
}
