import { NavLink } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/product", label: "Product" },
  { to: "/pricing", label: "Pricing" },
];

export default function PageNav() {
  return (
    <header className="container-app">
      <nav className="flex h-[76px] items-center justify-between border-b border-border">
        <NavLink
          to="/"
          className="text-xl font-semibold tracking-tight text-foreground"
        >
          my<span className="text-primary">Trips</span>
          <span className="text-primary">.</span>
        </NavLink>

        <ul className="hidden items-center gap-9 md:flex">
          {navLinks.map(({ to, label }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `text-sm transition-colors duration-200 ${
                    isActive
                      ? "font-medium text-foreground"
                      : "text-muted-foreground hover:text-foreground"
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
          className="rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Get Started
        </NavLink>
      </nav>
    </header>
  );
}
