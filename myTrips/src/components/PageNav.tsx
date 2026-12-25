import { NavLink } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/pricing", label: "Pricing" },
  { to: "/product", label: "Product" },
];

export default function PageNav() {
  return (
    <header className="container-app pt-5">
      <nav className="flex items-center justify-between rounded-2xl border border-border/70 bg-card/80 px-5 py-3.5 shadow-sm backdrop-blur-xl sm:px-7">
        <NavLink
          to="/"
          className="text-xl font-bold tracking-tight text-foreground"
        >
          my<span className="text-primary">Trips</span>
          <span className="text-primary">.</span>
        </NavLink>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-accent text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <NavLink
          to="/login"
          className="group flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-200 hover:opacity-90"
        >
          Get Started
          <ArrowUpRight
            size={16}
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </NavLink>
      </nav>
    </header>
  );
}
