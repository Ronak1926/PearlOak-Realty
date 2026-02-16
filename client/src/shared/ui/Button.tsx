import React from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "icon";
type Size = "sm" | "md";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  loading?: boolean;
  loadingText?: string;
  asChild?: boolean;
};

const Button = React.forwardRef<HTMLButtonElement, Props>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth,
      loading,
      loadingText,
      asChild,
      className,
      disabled,
      type,
      children,
      ...props
    },
    ref,
  ) => {
    const base =
      "transition-all disabled:opacity-70 inline-flex items-center justify-center gap-2 rounded-lg";

    const sizeClass = size === "sm" ? "px-4 py-2 text-sm" : "px-10 py-3";

    const variantClass =
      variant === "secondary"
        ? "bg-pearl-mutedBtn text-pearl-text border border-pearl-border shadow-pearl hover:bg-pearl-surface focus:ring-2 focus:ring-pearl-primary"
        : variant === "outline"
          ? "border border-pearl-border bg-pearl-card hover:bg-pearl-surface text-pearl-text"
          : variant === "ghost"
            ? "bg-transparent hover:bg-pearl-surface text-pearl-text"
            : variant === "icon"
              ? "border border-pearl-border bg-pearl-card hover:bg-pearl-surface text-pearl-text px-3 py-1"
              : "bg-pearl-primary text-pearl-bg hover:bg-pearl-primaryHover";

    const widthClass = fullWidth ? "w-full" : "";

    const computedSizeClass = variant === "icon" ? "p-2" : sizeClass;

    const combined = [
      base,
      computedSizeClass,
      variantClass,
      widthClass,
      className,
    ]
      .filter(Boolean)
      .join(" ");

    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{ className?: string }>;
      return React.cloneElement(child, {
        className: [combined, child.props.className].filter(Boolean).join(" "),
      });
    }

    return (
      <button
        ref={ref}
        type={type || "button"}
        className={combined}
        disabled={Boolean(disabled || loading)}
        {...props}
      >
        {loading ? loadingText || children : children}
      </button>
    );
  },
);

Button.displayName = "Button";

export default Button;
