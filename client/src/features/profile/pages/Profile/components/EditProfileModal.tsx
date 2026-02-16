import React, { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ModalShell from "@/shared/ui/ModalShell";
import Input from "@/shared/ui/Input";
import Button from "@/shared/ui/Button";
import { useUpdateMeMutation } from "@/redux/user/userApi";
import { signInSuccess } from "@/redux/user/userSlice";
import type { RootState } from "@/redux/store";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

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

const editProfileSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required"),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (v) => !v || /^\+?[0-9\s-]{7,20}$/.test(v),
      "Enter a valid phone number",
    ),
  dob: z.string().trim().optional(),
  address: z.string().trim().optional(),
  bio: z.string().trim().max(300, "Bio must be 300 characters or less").optional(),
});

type EditProfileFormValues = z.infer<typeof editProfileSchema>;

const EditProfileModal = ({ open, name, email, avatar, onClose }: Props) => {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state: RootState) => state.user);

  const [emailValue] = useState(email);

  const [updateMe, { isLoading }] = useUpdateMeMutation();

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
    watch,
  } = useForm<EditProfileFormValues>({
    resolver: zodResolver(editProfileSchema),
    defaultValues: {
      fullName: name,
      phone: currentUser?.phone || "",
      dob: currentUser?.dob || "",
      address: currentUser?.address || "",
      bio: currentUser?.bio || "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (!open) return;
    reset({
      fullName: currentUser?.fullName || name,
      phone: currentUser?.phone || "",
      dob: currentUser?.dob || "",
      address: currentUser?.address || "",
      bio: currentUser?.bio || "",
    });
  }, [open, currentUser, name, email]);

  const initials = useMemo(() => {
    const fullName = watch("fullName") || "User";
    const parts = fullName.split(" ").filter(Boolean);
    const first = parts[0]?.[0] || "U";
    const last = parts.length > 1 ? parts[parts.length - 1]?.[0] : "";
    return `${first}${last}`.toUpperCase();
  }, [watch]);

  const onSubmit = handleSubmit(async (values) => {
    try {
      const res = await updateMe({
        fullName: values.fullName,
        phone: values.phone,
        dob: values.dob,
        address: values.address,
        bio: values.bio,
        avatar,
      }).unwrap();

      const nextUser = (res as { user?: any }).user;
      if (nextUser) {
        dispatch(
          signInSuccess({
            ...(currentUser || {}),
            ...nextUser,
            _id: nextUser.id || nextUser._id || currentUser?._id,
          }),
        );
      }
      onClose();
    } catch (err: unknown) {
      if (err && typeof err === "object" && "data" in err) {
        const data = (err as { data?: any }).data;
        const fieldErrors =
          data && typeof data === "object" ? (data as any).fieldErrors : undefined;
        if (fieldErrors && typeof fieldErrors === "object") {
          for (const [key, messages] of Object.entries(fieldErrors)) {
            const msg = Array.isArray(messages)
              ? messages.filter((m) => typeof m === "string").join("\n")
              : typeof messages === "string"
                ? messages
                : "Invalid value";
            if (key === "fullName" || key === "phone" || key === "dob" || key === "address" || key === "bio") {
              setError(key as keyof EditProfileFormValues, {
                type: "server",
                message: msg,
              });
            }
          }
          return;
        }
      }

      const message =
        err && typeof err === "object" && "data" in err
          ? (err as { data?: any }).data?.message
          : undefined;
      alert(
        typeof message === "string" && message ? message : "Failed to update profile",
      );
    }
  });

  return (
    <ModalShell
      open={open}
      title="Edit Profile"
      description="Update your profile details below."
      onClose={onClose}
      maxWidthClassName="max-w-4xl"
    >
      <form onSubmit={onSubmit} className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6">
        <div className="space-y-4">
          <div>
            <div className="relative">
            <PersonOutlineIcon
              sx={{ fontSize: 18, opacity: 0.85 }}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
            />
            <Input
              placeholder="Full Name"
              {...register("fullName")}
              className="w-full px-10 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
            />
            </div>
            {errors.fullName?.message ? (
              <div className="mt-1 text-xs text-red-500">{errors.fullName.message}</div>
            ) : null}
          </div>

          <div>
            <div className="relative">
            <MailOutlineIcon
              sx={{ fontSize: 18, opacity: 0.85 }}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
            />
            <Input
              placeholder="Email"
              value={emailValue}
              disabled
              readOnly
              className="w-full px-10 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
            />
          </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <div className="relative">
              <PhoneOutlinedIcon
                sx={{ fontSize: 18, opacity: 0.85 }}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
              />
              <Input
                placeholder="Phone"
                {...register("phone")}
                className="w-full px-10 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
              />
            </div>
              {errors.phone?.message ? (
                <div className="mt-1 text-xs text-red-500">{errors.phone.message}</div>
              ) : null}
            </div>

            <div>
              <div className="relative">
              <CalendarMonthOutlinedIcon
                sx={{ fontSize: 18, opacity: 0.85 }}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
              />
              <Input
                type="date"
                {...register("dob")}
                className="w-full px-10 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
              />
            </div>
              {errors.dob?.message ? (
                <div className="mt-1 text-xs text-red-500">{errors.dob.message}</div>
              ) : null}
            </div>
          </div>

          <div>
            <div className="relative">
            <LocationOnOutlinedIcon
              sx={{ fontSize: 18, opacity: 0.85 }}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-pearl-subtle"
            />
            <Input
              placeholder="Address"
              {...register("address")}
              className="w-full px-10 py-2.5 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all"
            />
          </div>
            {errors.address?.message ? (
              <div className="mt-1 text-xs text-red-500">{errors.address.message}</div>
            ) : null}
          </div>

          <div>
            <div className="text-xs text-pearl-subtle mb-2">Bio</div>
            <textarea
              {...register("bio")}
              rows={4}
              className="w-full px-4 py-3 rounded-lg bg-pearl-mutedBtn border border-pearl-border focus:outline-none focus:ring-2 focus:ring-pearl-primary focus:border-transparent transition-all resize-none"
            />
            {errors.bio?.message ? (
              <div className="mt-1 text-xs text-red-500">{errors.bio.message}</div>
            ) : null}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button
              variant="primary"
              type="submit"
              loading={isLoading || isSubmitting}
              loadingText="Saving..."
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
      </form>
    </ModalShell>
  );
};

export default EditProfileModal;
