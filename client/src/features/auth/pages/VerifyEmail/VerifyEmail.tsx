import http from "@/lib/http";
import { AppDispatch } from "@/redux/store";
import {
  signInFailure,
  signInStart,
  signInSuccess,
} from "@/redux/user/userSlice";
import React, { FormEvent, useEffect, useState } from "react";
import type { AxiosError } from "axios";
import { useDispatch } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import AuthCard from "@/shared/ui/AuthCard";
import Button from "@/shared/ui/Button";
import Field from "@/shared/ui/Field";
import FieldLabel from "@/shared/ui/FieldLabel";
import Input from "@/shared/ui/Input";
import type { User } from "@/redux/user/userSlice";
import { persistor } from "@/redux/store";
import { propertyApi } from "@/redux/property/propertyApi";
import { userApi } from "@/redux/user/userApi";

type VerifyResponse = {
  user?: unknown;
  token?: unknown;
};

type BackendError = {
  message?: string;
};

const isRecord = (v: unknown): v is Record<string, unknown> =>
  Boolean(v) && typeof v === "object";

const parseUser = (v: unknown): User | null => {
  if (!isRecord(v)) return null;
  const out: User = {};
  if (typeof v._id === "string") out._id = v._id;
  if (typeof v.username === "string") out.username = v.username;
  if (typeof v.email === "string") out.email = v.email;
  if (typeof v.avatar === "string") out.avatar = v.avatar;
  return Object.keys(out).length ? out : null;
};

const useQuery = () => new URLSearchParams(useLocation().search);

const VerifyEmail = () => {
  const query = useQuery();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const email = query.get("email") || "";

  const [otp, setOtp] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setInterval(() => setCooldown((c) => c - 1), 1000);
    return () => clearInterval(t);
  }, [cooldown]);

  const handleVerify = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    if (!email) {
      setError("Missing email in URL");
      return;
    }

    try {
      setLoading(true);
      dispatch(signInStart());
      const res = await http.post("/auth/verify-otp", {
        email,
        otp,
      });
      const data = (res as { data?: VerifyResponse })?.data;
      const token = typeof data?.token === "string" ? data.token : null;
      dispatch(propertyApi.util.resetApiState());
      dispatch(userApi.util.resetApiState());
      await persistor.purge();

      try {
        localStorage.removeItem("token");
      } catch {}

      if (token) {
        try {
          localStorage.setItem("token", token);
        } catch {}
      }
      dispatch(
        signInSuccess(
          parseUser((res as { data?: VerifyResponse })?.data?.user),
        ),
      );
      persistor.persist();
      await persistor.flush();

      navigate("/");
    } catch (err: unknown) {
      const data = (err as AxiosError<BackendError>)?.response?.data;
      const msg = data?.message || "Verification failed";
      setError(msg);
      dispatch(signInFailure({ general: [msg] }));
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setMessage(null);
    setError(null);
    if (!email) {
      setError("Missing email in URL");
      return;
    }
    try {
      setLoading(true);
      await http.post("/auth/resend-otp", { email });
      setMessage("OTP resent. Please check your email.");
      setCooldown(30);
    } catch (err: unknown) {
      const data = (err as AxiosError<BackendError>)?.response?.data;
      setError(data?.message || "Failed to resend");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard
      title="Verify Email"
      subtitle={
        <>
          We sent a 6-digit code to
          <span className="text-pearl-text fond-medium">
            {email || "your email"}
          </span>
        </>
      }
    >
      <form className="flex flex-col gap-4" onSubmit={handleVerify}>
        <Field>
          <FieldLabel htmlFor="otp" className="text-xs text-pearl-subtle">
            Enter OTP
          </FieldLabel>
          <Input
            type="text"
            id="otp"
            inputMode="numeric"
            placeholder="Enter 6 digit code"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value.replace(/[^0-9]/g, "").slice(0, 8))
            }
            required
            autoComplete="one-time-code"
          />
        </Field>

        {message && <div className="text-green-500 text-sm">{message}</div>}
        {error && <div className="text-red-500 text-sm">{error}</div>}

        <Button
          type="submit"
          disabled={otp.length < 4}
          loading={loading}
          loadingText="Verifying..."
          fullWidth
        >
          Verify
        </Button>
      </form>
      <Button
        className="mt-4"
        onClick={handleResend}
        disabled={cooldown > 0}
        loading={loading}
        fullWidth
      >
        {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend OTP"}
      </Button>
    </AuthCard>
  );
};

export default VerifyEmail;
