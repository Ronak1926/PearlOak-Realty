import type { Request, Response } from "express";
import User from "../models/user.model";
import bcrypt from "bcryptjs";
import { isStrongPassword } from "../utills/strongpassword";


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
      path: '/',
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
    const userId = req.userId as string | undefined
    if (!userId) {
      return res.status(401).json({
        success: false,
        isAuthenticated: false,
        message: 'Unauthorized User',
      })
    }

    const user = await User.findById(userId).select('-password')
    if (!user) {
      return res.status(404).json({
        success: false,
        isAuthenticated: false,
        message: 'User not found',
      })
    }

    return res.status(200).json({
      success: true,
      isAuthenticated: true,
      user: {
        id: String(user._id),
        email: user.email,
        username: user.username,
        avatar_url: (user as unknown as { avatar?: unknown }).avatar ?? undefined,
        authProvider: (user as unknown as { authProvider?: unknown }).authProvider ?? 'local',
      },
    })
  } catch (error: unknown) {
    const message =
      typeof error === 'object' && error && 'message' in error
        ? String((error as { message?: unknown }).message)
        : undefined
    return res.status(500).json({
      success: false,
      isAuthenticated: false,
      message: message || 'Failed to fetch current user',
    })
  }
}
