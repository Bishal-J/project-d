import AppNav from "./AppNav";

export default function Sidebar() {
  return (
    <div>
      <AppNav />

      <p>List of cities</p>

      <footer>
        <p>&copy; Copyright {new Date().getFullYear()} by myTrips Inc.</p>
      </footer>
    </div>
  );
}
