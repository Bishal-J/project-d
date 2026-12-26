import { Outlet } from "react-router-dom";
import AppNav from "./AppNav";

export default function Sidebar() {
  return (
    <div>
      <AppNav />

      <Outlet />

      <footer>
        <p>&copy; Copyright {new Date().getFullYear()} by myTrips Inc.</p>
      </footer>
    </div>
  );
}
