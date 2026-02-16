import React from "react";
import Card from "@/shared/ui/Card";

import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import CakeOutlinedIcon from "@mui/icons-material/CakeOutlined";
import AlternateEmailIcon from "@mui/icons-material/AlternateEmail";

type Props = {
  name: string;
  email: string;
  username: string | undefined;
  address?: string | undefined;
  dob?: string | undefined;
  phone?: string | undefined;
  bio?: string | undefined;
};

const ProfileAboutCard: React.FC<Props> = ({
  name,
  email,
  username,
  address,
  dob,
  phone,
  bio,
}) => {
  const firstName = name?.split(" ")[0] || "User";

  const formattedDob = dob
    ? new Date(dob).toLocaleDateString()
    : "Not provided";

  return (
    <Card className="rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="p-5 border-b border-pearl-border flex items-center justify-between">
        <div className="text-base font-semibold">About {firstName}</div>
        <span className="text-xs px-2 py-1 rounded-full border border-pearl-border bg-pearl-muted-btn text-pearl-subtle inline-flex items-center gap-1.5">
          <VerifiedOutlinedIcon sx={{ fontSize: 14 }} />
          Verified
        </span>
      </div>

      {/* Details */}
      <div className="p-5 space-y-3 text-sm">
        {/* Full Name */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-pearl-subtle inline-flex items-center gap-2">
            <PersonOutlineIcon sx={{ fontSize: 16, opacity: 0.85 }} />
            Full Name
          </span>
          <span className="text-pearl-text truncate">
            {name || "Not provided"}
          </span>
        </div>

        {/* Username */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-pearl-subtle inline-flex items-center gap-2">
            <AlternateEmailIcon sx={{ fontSize: 16, opacity: 0.85 }} />
            Username
          </span>
          <span className="text-pearl-text">{username || "Not provided"}</span>
        </div>

        {/* Phone */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-pearl-subtle inline-flex items-center gap-2">
            <PhoneOutlinedIcon sx={{ fontSize: 16, opacity: 0.85 }} />
            Phone
          </span>
          <span className="text-pearl-text">{phone || "Not provided"}</span>
        </div>

        {/* Email */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-pearl-subtle inline-flex items-center gap-2">
            <MailOutlineIcon sx={{ fontSize: 16, opacity: 0.85 }} />
            Email
          </span>
          <span className="text-pearl-text truncate">{email}</span>
        </div>

        {/* DOB */}
        <div className="flex items-center justify-between gap-3">
          <span className="text-pearl-subtle inline-flex items-center gap-2">
            <CakeOutlinedIcon sx={{ fontSize: 16, opacity: 0.85 }} />
            Date of Birth
          </span>
          <span className="text-pearl-text">{formattedDob}</span>
        </div>

        {/* Address */}
        <div className="flex items-center justify-between gap-6">
          <span className="text-pearl-subtle inline-flex items-center gap-2">
            <LocationOnOutlinedIcon sx={{ fontSize: 16, opacity: 0.85 }} />
            Address
          </span>
          <span className="text-pearl-text truncate">
            {address || "Not provided"}
          </span>
        </div>
      </div>

      {/* Bio Section */}
      <div className="p-5 border-t border-pearl-border">
        <div className="text-sm text-pearl-subtle leading-relaxed">
          {bio || "No bio added yet."}
        </div>
      </div>
    </Card>
  );
};

export default ProfileAboutCard;
