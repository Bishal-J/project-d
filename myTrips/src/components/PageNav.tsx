import { NavLink } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/product", label: "Product" },
];

export default function PageNav() {
  return (
    <header className="container-app">
      <nav className="flex h-19  items-center justify-between border-b border-border">
        {/* Brand */}
        <NavLink
          to="/"
          className="font-heading text-xl font-semibold tracking-[-0.04em] text-foreground"
        >
          my<span className="text-primary">Trips</span>
          <span className="text-stamp">.</span>
        </NavLink>

        {/* Navigation */}
        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `relative py-2 text-[13px] transition-colors duration-200 ${
                    isActive
                      ? "font-semibold text-primary"
                      : "font-medium text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <NavLink
          to="/login"
          className="group inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-[13px] font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary/90"
        >
          Get Started
          <ArrowUpRight
            size={15}
            strokeWidth={1.5}
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </NavLink>
      </nav>
    </header>
  );
}
