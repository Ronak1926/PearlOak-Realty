import React from "react";
import Card from "@/shared/ui/Card";

import VerifiedOutlinedIcon from "@mui/icons-material/VerifiedOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";

type Props = {
  name: string;
  email: string;
};

const ProfileAboutCard: React.FC<Props> = ({ name, email }) => {
  return (
    <Card className="rounded-2xl overflow-hidden">
      <div className="p-5 border-b border-pearl-border flex items-center justify-between">
        <div className="text-base font-semibold">About {name.split(" ")[0]}</div>
        <span className="text-xs px-2 py-1 rounded-full border border-pearl-border bg-pearl-muted-btn text-pearl-subtle inline-flex items-center gap-1.5">
          <VerifiedOutlinedIcon sx={{ fontSize: 14 }} />
          Verified
        </span>
      </div>

      <div className="p-5 space-y-3 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-pearl-subtle inline-flex items-center gap-2">
            <PersonOutlineIcon sx={{ fontSize: 16, opacity: 0.85 }} />
            Full Name
          </span>
          <span className="text-pearl-text truncate">{name}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-pearl-subtle inline-flex items-center gap-2">
            <PhoneOutlinedIcon sx={{ fontSize: 16, opacity: 0.85 }} />
            Phone
          </span>
          <span className="text-pearl-text">+91 98765 43210</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-pearl-subtle inline-flex items-center gap-2">
            <MailOutlineIcon sx={{ fontSize: 16, opacity: 0.85 }} />
            Email
          </span>
          <span className="text-pearl-text truncate">{email}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-pearl-subtle inline-flex items-center gap-2">
            <LocationOnOutlinedIcon sx={{ fontSize: 16, opacity: 0.85 }} />
            Address
          </span>
          <span className="text-pearl-text truncate">Ahmedabad, Gujarat</span>
        </div>
      </div>

      <div className="p-5 border-t border-pearl-border">
        <div className="text-sm text-pearl-subtle leading-relaxed">
          Real estate member focused on helping clients find the right place to
          live, rent, or invest.
        </div>
      </div>
    </Card>
  );
};

export default ProfileAboutCard;
