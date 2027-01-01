import { LogOut, UserRound } from "lucide-react";
import { useAuth } from "../contexts/FakeAuthContext";
import { useNavigate } from "react-router-dom";

export default function User() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  function handleClick() {
    logout();
    navigate("/");
  }

  return (
    <div className="absolute right-5 top-5 z-1100 flex items-center gap-3 rounded-xl border border-border bg-card/95 p-2.5 shadow-floating backdrop-blur-sm">
      <div className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-secondary">
        {user?.avatar ? (
          <img
            src={user.avatar}
            alt={user.name || "User avatar"}
            className="size-full object-cover"
          />
        ) : (
          <UserRound
            size={18}
            strokeWidth={1.5}
            className="text-muted-foreground"
          />
        )}
      </div>

      <div className="hidden min-w-0 sm:block">
        <p className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          Welcome back
        </p>
        <p className="max-w-32 truncate text-sm font-semibold text-foreground">
          {user?.name || "Traveler"}
        </p>
      </div>

      <div className="h-8 w-px bg-border" />

      <button
        type="button"
        onClick={handleClick}
        aria-label="Logout"
        title="Logout"
        className="flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors duration-200 hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <LogOut size={17} strokeWidth={1.7} />
      </button>
    </div>
  );
}
