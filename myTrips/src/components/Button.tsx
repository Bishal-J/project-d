import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: "primary" | "secondary" | "outline" | "ghost" | "danger";
}

export default function Button({
  children,
  onClick,
  type = "primary",
}: ButtonProps) {
  const styles = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    outline:
      "border border-border bg-transparent text-foreground hover:bg-muted",
    ghost:
      "bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
    danger:
      "bg-destructive text-destructive-foreground hover:bg-destructive/90",
  };

  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${styles[type]}`}
    >
      {children}
    </button>
  );
}
