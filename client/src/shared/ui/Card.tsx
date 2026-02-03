import React from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
};

const Card: React.FC<Props> = ({ children, className }) => {
  const base =
    "bg-pearl-card border border-pearl-border rounded-xl shadow-pearl text-pearl-text";

  return <div className={className ? `${base} ${className}` : base}>{children}</div>;
};

export default Card;
