import React from "react";

type FieldProps = {
  children: React.ReactNode;
  className?: string;
};

const Field: React.FC<FieldProps> = ({ children, className }) => {
  return <div className={className || "flex flex-col gap-1"}>{children}</div>;
};

export default Field;
