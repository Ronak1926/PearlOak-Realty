import React, { useState } from "react";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import Input from "@/shared/ui/Input";

type Props = Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> & {
  defaultVisible?: boolean;
};

const PasswordInput = React.forwardRef<HTMLInputElement, Props>(
  ({ defaultVisible, className, ...props }, ref) => {
    const [visible, setVisible] = useState(Boolean(defaultVisible));

    return (
      <div className="relative">
        <Input
          ref={ref}
          {...props}
          type={visible ? "text" : "password"}
          className={className || "w-full"}
        />
        <button
          type="button"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-pearl-subtle hover:text-pearl-text"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? (
            <VisibilityOutlinedIcon fontSize="small" />
          ) : (
            <VisibilityOffOutlinedIcon fontSize="small" />
          )}
        </button>
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;
