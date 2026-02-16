import type { Request, Response } from "express";
import User from "../models/user.model";
import bcrypt from "bcryptjs";
import { isStrongPassword } from "../utills/strongPassword";
import { uploadBuffer } from "../utills/cloudinary";

export const test = (req: Request, res: Response) => {
  res.send("Hello");
};

export const deleteMe = async (req: Request, res: Response) => {
  try {
    const userId = req.userId as string | undefined;

    // User is not found
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized User",
      });
    }
    // check if user is exist or not

    const exists = await User.findById(userId);
    if (!exists) {
      return res.status(401).json({
        success: false,
        message: "User not found",
      });
    }
    // delete the user account

    await User.findByIdAndDelete(userId);

    // after deleting the cookie user should logout
    const isProd = process.env.NODE_ENV === "production";
    res.cookie("token", "", {
      httpOnly: true,
      secure: isProd,
      sameSite: isProd ? "none" : "lax",
      path: "/",
      expires: new Date(0), // expires immediately
    });

    return res.status(200).json({
      success: true,
      message: "Account Deleted",
    });
  } catch (error: unknown) {
    const message =
      typeof error === "object" && error && "message" in error
        ? String((error as { message?: unknown }).message)
        : undefined;
    return res.status(500).json({
      success: false,
      message: message || "Failed to delete account",
    });
  }
};

export const changePassword = async (req: Request, res: Response) => {
  try {
    const userId = req.userId as String | undefined;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized User",
      });
    }

    const { currentPassword, newPassword, confirmPassword } = (req.body ||
      {}) as {
      currentPassword: string;
      newPassword: string;
      confirmPassword: string;
    };

    const fieldErrors: Record<string, string[]> = {};

    if (!currentPassword)
      fieldErrors.currentPassword = ["Current password is required"];

    if (!newPassword) fieldErrors.newPassword = ["New password is required"];

    if (!confirmPassword)
      fieldErrors.confirmPassword = ["New password is required"];

    if (newPassword && !isStrongPassword(String(newPassword))) {
      fieldErrors.newPassword = [
        ...(fieldErrors.newPassword || []),
        "Password must be at least 8 characters and include 1 uppercase letter, 1 number and 1 special character",
      ];
    }

    if (newPassword && confirmPassword && newPassword !== confirmPassword) {
      fieldErrors.confirmPassword = [
        ...(fieldErrors.confirmPassword || []),
        "Passwords do not match",
      ];
    }

    if (Object.keys(fieldErrors).length > 0) {
      return res.status(404).json({
        success: false,
        fieldErrors,
      });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const ok = bcrypt.compareSync(String(currentPassword), user.password);

    if (!ok) {
      return res.status(401).json({
        success: false,
        fieldErrors: { currentPassword: ["Current password is incorrect"] },
      });
    }

    const hashed = bcrypt.hashSync(String(newPassword), bcrypt.genSaltSync(10));
    user.password = hashed;

    await user.save();

    return res.status(200).json({
      success: true,
      message: "Password updated successfully",
    });
  } catch (error: unknown) {
    const message =
      typeof error === "object" && error && "message" in error
        ? String((error as { message?: unknown }).message)
        : undefined;
    return res.status(500).json({
      success: false,
      message: message || "Failed to update password",
    });
  }
};

export const getMe = async (req: Request, res: Response) => {
  try {
    const userId = req.userId as string | undefined;
    if (!userId) {
      return res.status(401).json({
        success: false,
        isAuthenticated: false,
        message: "Unauthorized User",
      });
    }

    const user = await User.findById(userId).select("-password");
    if (!user) {
      return res.status(404).json({
        success: false,
        isAuthenticated: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      isAuthenticated: true,
      user: {
        id: String(user._id),
        email: user.email,
        username: user.username,
        avatar: (user as unknown as { avatar?: unknown }).avatar ?? undefined,
        fullName:
          (user as unknown as { fullName?: unknown }).fullName ?? undefined,
        phone: (user as unknown as { phone?: unknown }).phone ?? undefined,
        dob: (user as unknown as { dob?: unknown }).dob ?? undefined,
        address:
          (user as unknown as { address?: unknown }).address ?? undefined,
        bio: (user as unknown as { bio?: unknown }).bio ?? undefined,
        authProvider:
          (user as unknown as { authProvider?: unknown }).authProvider ??
          "local",
      },
    });
  } catch (error: unknown) {
    const message =
      typeof error === "object" && error && "message" in error
        ? String((error as { message?: unknown }).message)
        : undefined;
    return res.status(500).json({
      success: false,
      isAuthenticated: false,
      message: message || "Failed to fetch current user",
    });
  }
};


interface UpdateMeBody {
  username?: string;
  avatar?: string;
  fullName?: string;
  phone?: string;
  dob?: Date;
  address?: string;
  bio?: string;
  email?: string;
}


export const uploadAvatar = async (req: Request, res: Response) => {
  try {
    const userId = req.userId as string | undefined;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized User",
      });
    }
    const file = (req as unknown as { file?: Express.Multer.File }).file;
    if (!file || !file.buffer) {
      return res.status(400).json({
        success: false,
        fieldErrors: { avatar: ["No Image provided"] },
      });
    }
    const uploaded = await uploadBuffer(file.buffer, "avatars");

    const updated = await User.findByIdAndUpdate(
      userId,
      { avatar: uploaded.url },
      { new: true, runValidators: true, select: "-password" },
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }
    return res.status(200).json({
      success: true,
      user: {
        id: String(updated._id),
        email: updated.email,
        username: updated.username,
        avatar:
          (updated as unknown as { avatar?: unknown }).avatar ?? undefined,
        fullName: updated.fullName ?? undefined,
        phone: updated.phone ?? undefined,
        dob: updated.dob ?? undefined,
        address: updated.address ?? undefined,
        bio: updated.bio ?? undefined,
        authProvider: updated.authProvider ?? "local",
      },
    });
  } catch (error: unknown) {
    const message =
      typeof error === "object" && error && "message" in error
        ? String((error as { message?: unknown }).message)
        : undefined;
    return res.status(500).json({
      success: false,
      message: message || "Failed to upload avatar",
    });
  }
};

export const updateMe = async (req: Request, res: Response) => {
  try {
    const userId = req.userId as string | undefined;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized User",
      });
    }
    const { username, avatar, fullName, phone, dob, address, bio, email } =
      (req.body || {}) as UpdateMeBody;

    if (email !== undefined) {
      return res.status(400).json({
        success: false,
        fieldErrors: { email: ["Email cannot be updated"] },
      });
    }

    const patch: Record<string, unknown> = {};
    const fieldErrors: Record<string, string[]> = {};

    if (username !== undefined) {
      if (typeof username !== "string" || !username.trim()) {
        fieldErrors.username = ["Username must be a non-empty string"];
      } else {
        const next = username.trim();
        if (next.length < 3) {
          fieldErrors.username = ["Username must be at least 3 characters"];
        } else if (next.length > 30) {
          fieldErrors.username = ["Username must be at most 30 characters"];
        } else if (!/^[a-zA-Z0-9_]+$/.test(next)) {
          fieldErrors.username = [
            "Username can only contain letters, numbers, and underscores",
          ];
        } else {
          const exists = await User.findOne({
            username: next,
            _id: { $ne: userId },
          });
          if (exists) {
            fieldErrors.username = ["Username already exists"];
          } else {
            patch.username = next;
          }
        }
      }
    }

    if (avatar !== undefined) {
      if (typeof avatar !== "string") {
        fieldErrors.avatar = ["Avatar must be a string URL"];
      } else {
        patch.avatar = avatar.trim();
      }
    }

    if (fullName !== undefined) {
      if (typeof fullName !== "string") {
        fieldErrors.fullName = ["FullName must be a string"];
      } else {
        patch.fullName = fullName.trim();
      }
    }

    if (phone !== undefined) {
      if (typeof phone !== "string") {
        fieldErrors.phone = ["phone must be a string"];
      } else if (phone.length !== 10) {
        fieldErrors.phone = ["wrong phonenumber"];
      } else {
        patch.phone = phone.trim();
      }
    }

    if (dob !== undefined) {
      if (!dob) {
        patch.dob = undefined;
      } else if (typeof dob === "string") {
        const d = new Date(dob);

        if (Number.isNaN(d.getTime())) {
          fieldErrors.dob = ["Date of birth must be a valid date"];
        } else {
          patch.dob = d; // Mongoose accepts Date
        }
      } else {
        fieldErrors.dob = ["Date of birth must be a valid date"];
      }
    }

    if (address !== undefined) {
      if (typeof address !== "string") {
        fieldErrors.address = ["Address must be a string"];
      } else {
        patch.address = address.trim();
      }
    }

    if (bio !== undefined) {
      if (typeof bio !== "string") {
        fieldErrors.address = ["bio must be a string"];
      } else {
        patch.bio = bio.trim();
      }
    }

    if (Object.keys(fieldErrors).length > 0) {
      return res.status(400).json({
        success: false,
        fieldErrors,
      });
    }

    const updated = await User.findByIdAndUpdate(userId, patch, {
      new: true,
      runValidators: true,
      select: "-password",
    });

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user: {
        id: updated._id.toString(),
        email: updated.email,
        username: updated.username,
        avatar: updated.avatar ?? undefined,
        fullName: updated.fullName ?? undefined,
        phone: updated.phone ?? undefined,
        dob: updated.dob ?? undefined,
        address: updated.address ?? undefined,
        bio: updated.bio ?? undefined,
        authProvider: updated.authProvider ?? "local",
      },
    });
  } catch (error: unknown) {
    const message =
      typeof error === "object" && error && "message" in error
        ? String((error as { message?: unknown }).message)
        : undefined;
    return res.status(500).json({
      success: false,
      message: message || "Failed to update profile",
    });
  }
};
