import type { ComponentPropsWithoutRef } from "react";

interface ButtonProps extends ComponentPropsWithoutRef<"button"> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
}

export default function Button({
  children,
  variant = "primary",
  type = "button",
  className = "",
  ...rest
}: ButtonProps) {
  const styles = {
    primary:
      "border border-primary bg-primary text-primary-foreground hover:bg-primary/90 hover:border-primary/90",
    secondary:
      "border border-border bg-secondary text-secondary-foreground hover:bg-muted",
    outline:
      "border border-border bg-card text-foreground hover:border-primary/40 hover:bg-accent hover:text-primary",
    ghost:
      "border border-transparent bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
    danger:
      "border border-destructive bg-destructive text-destructive-foreground hover:bg-destructive/90",
  };

  return (
    <button
      type={type}
      className={`
        inline-flex min-h-10 items-center justify-center gap-2
        rounded-lg px-4 py-2.5
        text-sm font-medium
        transition-colors duration-200 ease-out
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-primary focus-visible:ring-offset-2
        focus-visible:ring-offset-background
        disabled:pointer-events-none disabled:opacity-50
        ${styles[variant]}
        ${className}
      `}
      {...rest}
    >
      {children}
    </button>
  );
}
