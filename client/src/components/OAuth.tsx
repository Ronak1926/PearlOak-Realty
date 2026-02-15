import React, { useState } from "react";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { app } from "@/firebase";
import http from "@/lib/http";
import { useDispatch } from "react-redux";
import { signInSuccess } from "@/redux/user/userSlice";
import { useNavigate } from "react-router-dom";
import type { AppDispatch } from "@/redux/store";
import Button from "@/shared/ui/Button";
import { persistor } from "@/redux/store";
import { propertyApi } from "@/redux/property/propertyApi";
import { userApi } from "@/redux/user/userApi";
import ModalShell from "@/shared/ui/ModalShell";
import Input from "@/shared/ui/Input";
import PasswordInput from "@/shared/ui/PasswordInput";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  googleCompleteSchema,
  type GoogleCompleteSchema,
} from "@/shared/validation/authSchemas";

const OAuth: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [completeOpen, setCompleteOpen] = useState(false);
  const [pendingToken, setPendingToken] = useState<string | null>(null);
  const [completeError, setCompleteError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<GoogleCompleteSchema>({
    resolver: zodResolver(googleCompleteSchema),
    defaultValues: {
      username: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onSubmit",
  });

  const closeComplete = () => {
    if (loading) return;
    setCompleteError(null);
    setPendingToken(null);
    reset();
    setCompleteOpen(false);
  };

  const finalizeLogin = async (data: unknown) => {
    dispatch(propertyApi.util.resetApiState());
    dispatch(userApi.util.resetApiState());
    await persistor.purge();
    try {
      localStorage.removeItem("token");
    } catch {
      // ignore
    }

    const token =
      data && typeof data === "object" && "token" in data && typeof (data as { token?: unknown }).token === "string"
        ? (data as { token: string }).token
        : null;

    if (token) {
      try {
        localStorage.setItem("token", token);
      } catch {
        // ignore
      }
    }

    const user =
      data && typeof data === "object" && "user" in data ? (data as { user?: unknown }).user : null;
    dispatch(signInSuccess(user as never));
    persistor.persist();
    await persistor.flush();
    navigate("/");
  };

  const onCompleteSubmit = async (values: GoogleCompleteSchema) => {
    setCompleteError(null);
    if (!pendingToken) {
      setCompleteError("Missing signup token. Please try again.");
      return;
    }
    try {
      setLoading(true);
      const res = await http.post("/auth/google/complete", {
        pendingToken,
        username: values.username,
        password: values.password,
        confirmPassword: values.confirmPassword,
      });
      closeComplete();
      await finalizeLogin(res?.data);
    } catch (error: unknown) {
      const message =
        error && typeof error === "object" && "response" in error
          ? (error as { response?: unknown }).response &&
            typeof (error as { response?: unknown }).response === "object" &&
            (error as { response?: { data?: unknown } }).response?.data &&
            typeof (error as { response?: { data?: unknown } }).response?.data === "object" &&
            "message" in ((error as { response?: { data?: unknown } }).response?.data as object)
            ? String(
                ((error as { response?: { data?: unknown } }).response?.data as {
                  message?: unknown;
                }).message,
              )
            : undefined
          : undefined;
      setCompleteError(
        typeof message === "string" && message ? message : "Failed to complete signup",
      );
    } finally {
      setLoading(false);
    }
  };
  const handleGoogleClick = async () => {
    try {
      setLoading(true);
      const provider = new GoogleAuthProvider();
      const auth = getAuth(app);
      const result = await signInWithPopup(auth, provider);

      const res = await http.post("/auth/google", {
        name: result.user.displayName,
        email: result.user.email,
        photo: result.user.photoURL,
      });

      const needsCompletion = Boolean(res?.data?.needsCompletion);
      if (needsCompletion) {
        const suggestedUsername =
          typeof res?.data?.suggestedUsername === "string"
            ? res.data.suggestedUsername
            : "";
        const pToken =
          typeof res?.data?.pendingToken === "string" ? res.data.pendingToken : null;
        if (!pToken) {
          throw new Error("Missing pending token");
        }
        setPendingToken(pToken);
        reset({ username: suggestedUsername, password: "", confirmPassword: "" });
        setCompleteError(null);
        setCompleteOpen(true);
        return;
      }

      await finalizeLogin(res?.data);
    } catch (error: unknown) {
      const message =
        error && typeof error === "object" && "message" in error
          ? (error as { message?: unknown }).message
          : undefined;
      console.log("Could not sign in with google", message || error);
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <Button
        type="button"
        onClick={handleGoogleClick}
        loading={loading}
        loadingText="Continuing with Google"
        fullWidth
      >
        Continue With Google
      </Button>

      <ModalShell
        open={completeOpen}
        title="Complete Signup"
        description="Choose a username and set a password to finish creating your account."
        onClose={closeComplete}
        maxWidthClassName="max-w-xl"
      >
        <form className="space-y-4" onSubmit={handleSubmit(onCompleteSubmit)}>
          {completeError ? (
            <div className="rounded-xl border border-pearl-border bg-pearl-mutedBtn px-4 py-3 text-sm text-pearl-text">
              {completeError}
            </div>
          ) : null}

          <div>
            <Input placeholder="Username" {...register("username")} />
            {errors.username?.message ? (
              <div className="text-xs text-red-500 mt-1">{errors.username.message}</div>
            ) : null}
          </div>

          <div>
            <PasswordInput placeholder="Password" {...register("password")} />
            {errors.password?.message ? (
              <div className="text-xs text-red-500 mt-1">{errors.password.message}</div>
            ) : null}
          </div>

          <div>
            <PasswordInput placeholder="Confirm Password" {...register("confirmPassword")} />
            {errors.confirmPassword?.message ? (
              <div className="text-xs text-red-500 mt-1">{errors.confirmPassword.message}</div>
            ) : null}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={closeComplete} disabled={loading}>
              Cancel
            </Button>
            <Button
              variant="primary"
              type="submit"
              loading={loading}
              loadingText="Creating..."
            >
              Create Account
            </Button>
          </div>
        </form>
      </ModalShell>
    </>
  );
};

export default OAuth;
