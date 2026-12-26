import { NavLink } from "react-router-dom";

const navLinks = [
  { to: "/app/cities", label: "Cities" },
  { to: "/app/countries", label: "Countries" },
];

export default function AppNav() {
  return (
    <header className="px-6 pt-6">
      <NavLink
        to="/app/cities"
        className="text-xl font-semibold tracking-tight text-foreground"
      >
        my<span className="text-primary">Trips</span>
        <span className="text-primary">.</span>
      </NavLink>

      <nav className="mt-7">
        <ul className="flex items-center gap-7 border-b border-border">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                className={({ isActive }) =>
                  `relative block border-b-2 px-1 pb-3 text-sm transition-colors duration-200 ${
                    isActive
                      ? "border-primary font-semibold text-primary"
                      : "border-transparent font-medium text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
