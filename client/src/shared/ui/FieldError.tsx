import React from "react";

type ErrorLike = {
  message?: string;
};

type FieldErrorProps = {
  errors: ErrorLike[];
  className?: string;
};

const FieldError: React.FC<FieldErrorProps> = ({ errors, className }) => {
  const first = errors?.[0];
  if (!first?.message) return null;

  return (
    <p className={className || "mt-1 text-xs text-red-500"}>
      {first.message}
    </p>
  );
};

export default FieldError;
