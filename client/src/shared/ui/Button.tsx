import React from "react";

type Variant = "primary" | "secondary";
type Size = "sm" | "md";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  fullWidth?: boolean;
  loading?: boolean;
  loadingText?: string;
};

const Button = React.forwardRef<HTMLButtonElement, Props>(
  (
    {
      variant = "primary",
      size = "md",
      fullWidth,
      loading,
      loadingText,
      className,
      disabled,
      type,
      children,
      ...props
    },
    ref
  ) => {
    const base =
      "uppercase transition-all disabled:opacity-70 inline-flex items-center justify-center gap-2 rounded-lg";

    const sizeClass =
      size === "sm" ? "px-3 py-1 text-sm" : "p-3";

    const variantClass =
      variant === "secondary"
        ? "bg-pearl-mutedBtn text-pearl-text border border-pearl-border shadow-pearl hover:bg-pearl-surface focus:ring-2 focus:ring-pearl-primary"
        : "bg-pearl-primary text-pearl-bg hover:bg-pearl-primaryHover";

    const widthClass = fullWidth ? "w-full" : "";

    const combined = [base, sizeClass, variantClass, widthClass, className]
      .filter(Boolean)
      .join(" ");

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
  }
);

Button.displayName = "Button";

export default Button;
