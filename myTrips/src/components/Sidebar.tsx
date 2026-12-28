import { Outlet } from "react-router-dom";
import AppNav from "./AppNav";

export default function Sidebar() {
  return (
    <div className="flex h-full flex-col bg-background">
      <AppNav />

      {/* Page Content */}
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-6 sm:px-6">
        <Outlet />
      </div>

      {/* Footer */}
      <footer className="border-t border-border px-5 py-4 sm:px-6">
        <div className="flex items-center justify-between">
          <p className="font-bold tracking-[-0.04em] text-foreground">
            my<span className="text-primary">Trips</span>
            <span className="text-stamp">.</span>
          </p>

          <p className="text-meta text-muted-foreground">
            © {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
