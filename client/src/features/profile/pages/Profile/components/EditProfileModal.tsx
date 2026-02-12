import React, { useMemo, useState } from "react";
import ModalShell from "@/shared/ui/ModalShell";
import Input from "@/shared/ui/Input";
import Button from "@/shared/ui/Button";

import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhotoCameraOutlinedIcon from "@mui/icons-material/PhotoCameraOutlined";

type Props = {
  open: boolean;
  name: string;
  email: string;
  avatar: string;
  onClose: () => void;
};

const EditProfileModal = ({ open, name, email, avatar, onClose }: Props) => {
  const [fullName, setFullName] = useState(name);
  const [emailValue, setEmailValue] = useState(email);
  const [phone, setPhone] = useState("+91 9876543210");
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState(
    "123 Oakwood Lane, Ahmedabad, Gujarat",
  );
  const [bio, setBio] = useState(
    "Real estate investor and agent with over 8 years of experience helping clients buy, sell, and invest in properties in Ahmedabad.",
  );

  const initials = useMemo(() => {
    const parts = (fullName || "User").split(" ").filter(Boolean);
    const first = parts[0]?.[0] || "U";
    const last = parts.length > 1 ? parts[parts.length - 1]?.[0] : "";
    return `${first}${last}`.toUpperCase();
  }, [fullName]);

  return (
    <ModalShell
      open={open}
      title="Edit Profile"
      description="Update your profile details below."
      onClose={onClose}
      maxWidthClassName="max-w-4xl"
    >
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6">
        <div className="space-y-4">
          <div className="relative">
            <PersonOutlineIcon
              sx={{ fontSize: 18, opacity: 0.85 }}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
            />
            <Input
              placeholder="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-10 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="relative">
            <MailOutlineIcon
              sx={{ fontSize: 18, opacity: 0.85 }}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
            />
            <Input
              placeholder="Email"
              value={emailValue}
              onChange={(e) => setEmailValue(e.target.value)}
              className="w-full px-10 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <PhoneOutlinedIcon
                sx={{ fontSize: 18, opacity: 0.85 }}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
              />
              <Input
                placeholder="Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-10 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
              />
            </div>

            <div className="relative">
              <CalendarMonthOutlinedIcon
                sx={{ fontSize: 18, opacity: 0.85 }}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
              />
              <Input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full px-10 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
              />
            </div>
          </div>

          <div className="relative">
            <LocationOnOutlinedIcon
              sx={{ fontSize: 18, opacity: 0.85 }}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
            />
            <Input
              placeholder="Address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-10 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
            />
          </div>

          <div>
            <div className="text-xs text-pearl-subtle mb-2">Bio</div>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all resize-none"
            />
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
              Save Changes
            </Button>
          </div>
        </div>

        <div className="lg:border-l border-pearl-border lg:pl-6">
          <div className="flex flex-col items-center gap-4">
            <div className="relative">
              <div className="h-44 w-44 rounded-full overflow-hidden border border-pearl-border bg-pearl-mutedBtn">
                {avatar ? (
                  <img
                    src={avatar}
                    alt="profile"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="h-full w-full flex items-center justify-center text-4xl font-semibold text-pearl-text">
                    {initials}
                  </div>
                )}
              </div>

              <button
                type="button"
                className="absolute bottom-2 right-2 h-10 w-10 rounded-full border border-pearl-border bg-pearl-mutedBtn text-pearl-text hover:bg-pearl-mutedHover inline-flex items-center justify-center"
                aria-label="Change profile picture"
                onClick={() => {
                  // UI only
                }}
              >
                <PhotoCameraOutlinedIcon fontSize="small" />
              </button>
            </div>

            <div className="text-sm text-pearl-subtle">Profile Picture</div>

            <div className="w-full rounded-xl border border-pearl-border bg-pearl-mutedBtn p-4">
              <div className="flex items-center gap-2 text-md text-pearl-text">
                <PhotoCameraOutlinedIcon sx={{ fontSize: 18, opacity: 0.9 }} />
                Upload will be enabled after API integration.
              </div>
              <div className="mt-2 text-sm text-pearl-subtle">
                Supported: JPG, PNG. Recommended size: 512x512.
              </div>
            </div>
          </div>
        </div>
      </div>
    </ModalShell>
  );
};

export default EditProfileModal;
