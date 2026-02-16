import { useMemo, useState } from "react";
import ModalShell from "@/shared/ui/ModalShell";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useChangePasswordMutation } from "@/redux/user/userApi";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import PasswordInput from "@/shared/ui/PasswordInput";
import Button from "@/shared/ui/Button";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  changePasswordSchema,
  type ChangePasswordSchema,
} from "@/shared/validation/authSchemas";

type Props = {
  open: boolean;
  onClose: () => void;
};

const ChangePasswordModal = ({ open, onClose }: Props) => {
  const [localError, setLocalError] = useState<string | null>(null);
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ChangePasswordSchema>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    },
    mode: "onSubmit",
  });

  const currentPassword = watch("currentPassword");
  const newPassword = watch("newPassword");
  const confirmPassword = watch("confirmPassword");

  const rules = useMemo(() => {
    const min8 = newPassword.length >= 8;
    const uppercase = /[A-Z]/.test(newPassword);
    const number = /\d/.test(newPassword);
    const special = /[^A-Za-z0-9]/.test(newPassword);

    return [
      { id: "min8", label: "Minimum 8 characters", ok: min8 },
      { id: "upper", label: "One uppercase letter", ok: uppercase },
      { id: "num", label: "One number", ok: number },
      { id: "special", label: "One special character (!@#$%)", ok: special },
    ];
  }, [newPassword]);

  const strong = rules.every((r) => r.ok);
  const match = confirmPassword.length > 0 && confirmPassword === newPassword;

  const submitDisabled =
    isLoading ||
    !currentPassword ||
    !newPassword ||
    !confirmPassword ||
    !strong ||
    !match;

  const handleClose = () => {
    if (isLoading) return;
    setLocalError(null);
    reset();
    onClose();
  };

  const onSubmit = async (values: ChangePasswordSchema) => {
    setLocalError(null);
    try {
      const res = await changePassword({
        currentPassword: values.currentPassword,
        newPassword: values.newPassword,
        confirmPassword: values.confirmPassword,
      }).unwrap();

      if (res && typeof res === "object" && "success" in res && !res.success) {
        const fieldErrors =
          "fieldErrors" in res &&
          res.fieldErrors &&
          typeof res.fieldErrors === "object"
            ? res.fieldErrors
            : undefined;

        const firstFieldMessage = fieldErrors
          ? Object.values(fieldErrors)
              .flat()
              .find((m) => typeof m === "string" && m)
          : undefined;

        setLocalError(
          typeof firstFieldMessage === "string" && firstFieldMessage
            ? firstFieldMessage
            : res.message || "Failed to update password",
        );
        return;
      }

      reset();
      handleClose();
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: unknown }).data &&
            typeof (err as { data?: unknown }).data === "object" &&
            (err as { data?: unknown }).data &&
            "message" in ((err as { data?: unknown }).data as object)
            ? String(
                ((err as { data?: unknown }).data as { message?: unknown })
                  .message,
              )
            : undefined
          : undefined;

      setLocalError(
        typeof message === "string" && message
          ? message
          : "Failed to update password",
      );
    }
  };

  return (
    <ModalShell
      open={open}
      title="Change Password"
      description="Enter your current password below to create a new password."
      onClose={handleClose}
      maxWidthClassName="max-w-xl"
    >
      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        {localError ? (
          <div className="rounded-xl border border-pearl-border bg-pearl-mutedBtn px-4 py-3 text-sm text-pearl-text">
            {localError}
          </div>
        ) : null}
        <div className="relative">
          <LockOutlinedIcon
            sx={{ fontSize: 18, opacity: 0.85 }}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
          />
          <PasswordInput
            placeholder="Current Password"
            {...register("currentPassword")}
            className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
          />
        </div>
        {errors.currentPassword?.message ? (
          <div className="text-xs text-red-500">{errors.currentPassword.message}</div>
        ) : null}

        <div className="relative">
          <LockOutlinedIcon
            sx={{ fontSize: 18, opacity: 0.85 }}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
          />
          <PasswordInput
            placeholder="New Password"
            {...register("newPassword")}
            className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
          />
        </div>
        {errors.newPassword?.message ? (
          <div className="text-xs text-red-500">{errors.newPassword.message}</div>
        ) : null}

        <div className="relative">
          <LockOutlinedIcon
            sx={{ fontSize: 18, opacity: 0.85 }}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
          />
          <PasswordInput
            placeholder="Confirm New Password"
            {...register("confirmPassword")}
            className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
          />
        </div>
        {errors.confirmPassword?.message ? (
          <div className="text-xs text-red-500">{errors.confirmPassword.message}</div>
        ) : null}

        <div className="rounded-xl border border-pearl-border bg-pearl-mutedBtn p-4">
          <div className="flex items-center gap-2 text-sm font-medium">
            <CheckCircleRoundedIcon
              sx={{ fontSize: 18 }}
              className={strong ? "text-pearl-success" : "text-pearl-subtle"}
            />
            <span className="text-pearl-text">Strong password</span>
          </div>

          <div className="mt-3 space-y-2">
            {rules.map((r) => (
              <div key={r.id} className="flex items-center gap-2 text-sm">
                <span
                  className={r.ok ? "text-pearl-success" : "text-pearl-subtle"}
                >
                  <CheckCircleRoundedIcon sx={{ fontSize: 16 }} />
                </span>
                <span
                  className={r.ok ? "text-pearl-text" : "text-pearl-subtle"}
                >
                  {r.label}
                </span>
              </div>
            ))}
            <div className="flex items-center gap-2 text-sm">
              <span
                className={match ? "text-pearl-success" : "text-pearl-subtle"}
              >
                <CheckCircleRoundedIcon sx={{ fontSize: 16 }} />
              </span>
              <span className={match ? "text-pearl-text" : "text-pearl-subtle"}>
                Passwords match
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <Button
            variant="secondary"
            onClick={handleClose}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            loading={isLoading}
            loadingText="Updating..."
            // disabled={submitDisabled}
            type="submit"
          >
            Update Password
          </Button>
        </div>
      </form>
    </ModalShell>
  );
};

export default ChangePasswordModal;
