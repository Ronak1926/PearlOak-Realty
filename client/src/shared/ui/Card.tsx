import React from "react";

type Props = React.HTMLAttributes<HTMLDivElement> & {
  children: React.ReactNode;
  className?: string;
};

const Card: React.FC<Props> = ({ children, className, ...rest }) => {
  const base =
    "bg-pearl-card border border-pearl-border rounded-xl shadow-pearl text-pearl-text";

  return (
    <div className={className ? `${base} ${className}` : base} {...rest}>
      {children}
    </div>
  );
};

export default Card;
