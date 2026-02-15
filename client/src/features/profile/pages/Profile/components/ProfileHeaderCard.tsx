import React from "react";
import Card from "@/shared/ui/Card";
import Button from "@/shared/ui/Button";

import MailOutlineIcon from "@mui/icons-material/MailOutline";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";

type Props = {
  name: string;
  email: string;
  avatar: string;
  canChangePassword?: boolean;
  onEditProfile: () => void;
  onChangePassword: () => void;
  onLogout: () => void;
};

const ProfileHeaderCard: React.FC<Props> = ({
  name,
  email,
  avatar,
  canChangePassword = true,
  onEditProfile,
  onChangePassword,
  onLogout,
}) => {
  return (
    <Card className="rounded-2xl overflow-hidden">
      <div className="p-4 md:p-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="shrink-0">
            <img
              src={avatar}
              alt="profile"
              className="rounded-full h-20 w-20 md:h-24 md:w-24 object-cover ring-2 ring-white/10"
            />
          </div>

          <div>
            <div className="text-2xl md:text-3xl font-bold font-display text-pearl-text">
              {name}
            </div>
            <div className="mt-2 text-sm text-pearl-subtle space-y-1">
              <div className="flex items-center gap-2">
                <MailOutlineIcon sx={{ fontSize: 16, opacity: 0.85 }} />
                <span>{email}</span>
              </div>
              <div className="flex items-center gap-2">
                <PhoneOutlinedIcon sx={{ fontSize: 16, opacity: 0.85 }} />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <LocationOnOutlinedIcon sx={{ fontSize: 16, opacity: 0.85 }} />
                <span>Member since 2025</span>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pearl-border bg-pearl-muted-btn text-xs text-pearl-text">
                <span className="h-2 w-2 rounded-full bg-pearl-success" />
                Member
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 md:justify-end">
          <Button variant="secondary" onClick={onEditProfile}>
            Edit Profile
          </Button>
          {canChangePassword ? (
            <Button variant="secondary" onClick={onChangePassword}>
              Change Password
            </Button>
          ) : null}
          <Button variant="secondary" onClick={onLogout}>
            Logout
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ProfileHeaderCard;
