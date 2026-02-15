import { useMemo, useState } from "react";
import ModalShell from "@/shared/ui/ModalShell";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useChangePasswordMutation } from "@/redux/user/userApi";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import PasswordInput from "@/shared/ui/PasswordInput";
import Button from "@/shared/ui/Button";

type Props = {
  open: boolean;
  onClose: () => void;
};

const ChangePasswordModal = ({ open, onClose }: Props) => {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [localError, setLocalError] = useState<string | null>(null);
  const [changePassword, { isLoading }] = useChangePasswordMutation();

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
    onClose();
  };

  const handleSubmit = async () => {
    setLocalError(null);

    if (!currentPassword || !newPassword || !confirmPassword) {
      setLocalError("Please fill all fields");
      return;
    }
    if (!strong) {
      setLocalError("New password is not strong enough");
      return;
    }
    if (newPassword !== confirmPassword) {
      setLocalError("Passwords do not match");
      return;
    }

    try {
      const res = await changePassword({
        currentPassword,
        newPassword,
        confirmPassword,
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

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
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
      <div className="space-y-4">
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
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
          />
        </div>

        <div className="relative">
          <LockOutlinedIcon
            sx={{ fontSize: 18, opacity: 0.85 }}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
          />
          <PasswordInput
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
          />
        </div>

        <div className="relative">
          <LockOutlinedIcon
            sx={{ fontSize: 18, opacity: 0.85 }}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
          />
          <PasswordInput
            placeholder="Confirm New Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
          />
        </div>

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
            disabled={submitDisabled}
            onClick={handleSubmit}
          >
            Update Password
          </Button>
        </div>
      </div>
    </ModalShell>
  );
};

export default ChangePasswordModal;
