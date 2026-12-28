import { NavLink } from "react-router-dom";
import { MapPin, Globe2 } from "lucide-react";

const navLinks = [
  {
    to: "/app/cities",
    label: "Cities",
    icon: MapPin,
  },
  {
    to: "/app/countries",
    label: "Countries",
    icon: Globe2,
  },
];

export default function AppNav() {
  return (
    <header className="px-5 pt-6 sm:px-6">
      {/* Brand */}
      <div className="flex items-center justify-between">
        <NavLink
          to="/app/cities"
          className="font-heading text-xl font-semibold tracking-[-0.04em] text-foreground"
        >
          my<span className="text-primary">Trips</span>
          <span className="text-stamp">.</span>
        </NavLink>

        <span className="text-meta text-muted-foreground">YOUR TRAVEL LOG</span>
      </div>

      {/* Navigation */}
      <nav className="mt-7">
        <ul className="flex items-center gap-6 border-b border-border">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink
                to={to}
                end
                className={({ isActive }) =>
                  `relative flex items-center gap-2 border-b-2 px-1 pb-3 text-[13px] transition-colors duration-200 ${
                    isActive
                      ? "border-primary font-semibold text-primary"
                      : "border-transparent font-medium text-muted-foreground hover:text-foreground"
                  }`
                }
              >
                <Icon size={15} strokeWidth={1.5} />
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
