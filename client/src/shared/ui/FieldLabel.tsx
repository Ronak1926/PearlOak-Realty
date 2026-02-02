import React from "react";

type FieldLabelProps = React.LabelHTMLAttributes<HTMLLabelElement>;

const FieldLabel: React.FC<FieldLabelProps> = ({ className, ...props }) => {
  return (
    <label
      className={
        className ||
        "block text-sm mb-1.5 text-pearl-subtle font-medium"
      }
      {...props}
    />
  );
};

export default FieldLabel;
