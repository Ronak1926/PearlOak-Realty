import { useMemo, useState } from "react";
import ModalShell from "@/shared/ui/ModalShell";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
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

  return (
    <ModalShell
      open={open}
      title="Change Password"
      description="Enter your current password below to create a new password."
      onClose={onClose}
      maxWidthClassName="max-w-xl"
    >
      <div className="space-y-4">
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
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              onClose();
            }}
          >
            Update Password
          </Button>
        </div>
      </div>
    </ModalShell>
  );
};

export default ChangePasswordModal;
