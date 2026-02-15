import { AxiosError } from "axios";
import http from "@/lib/http";

import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  signInStart,
  signInFailure,
  signInSuccess,
  clearFieldError,
} from "@/redux/user/userSlice";
import OAuth from "@/components/OAuth";
import { persistor, type AppDispatch, type RootState } from "@/redux/store";
import type { User } from "@/redux/user/userSlice";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  signInSchema,
  type SignInSchema,
} from "@/shared/validation/authSchemas";
import AuthCard from "@/shared/ui/AuthCard";
import Button from "@/shared/ui/Button";
import Field from "@/shared/ui/Field";
import FieldError from "@/shared/ui/FieldError";
import FieldLabel from "@/shared/ui/FieldLabel";
import Input from "@/shared/ui/Input";
import PasswordInput from "@/shared/ui/PasswordInput";
import { Persistor } from "redux-persist";
import { propertyApi } from "@/redux/property/propertyApi";
import { userApi } from "@/redux/user/userApi";

type SignInResponse = {
  user?: unknown;
  token?: unknown;
};

type BackendError = {
  fieldErrors?: Record<string, string[]>;
  errors?: string[];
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

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  type FieldErrors = Record<string, string[] | string>;

  const { loading, error } = useSelector((state: RootState) => state.user);

  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors,
  } = useForm<SignInSchema>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onSubmit",
  });

  const renderFieldErrors = (name: string) => {
    const val = isRecord(error) ? (error[name] as unknown) : undefined;
    if (!val) return null;

    const messages = Array.isArray(val) ? val : [val];

    return (
      <ul className="mt-1 space-y-0.5">
        {messages.map((msg, idx) => (
          <li key={idx} className="text-xs text-red-500">
            {msg}
          </li>
        ))}
      </ul>
    );
  };

  const onSubmit = async (values: SignInSchema) => {
    dispatch(signInStart());

    try {
      const res = await http.post("/auth/signin", values);
      const data = (res as { data?: SignInResponse })?.data;
      const user = parseUser(data?.user);

      dispatch(propertyApi.util.resetApiState());
      dispatch(userApi.util.resetApiState());
      await persistor.purge();
      try {
        localStorage.removeItem("token");
      } catch {
        // ignore
      }

      const token = typeof data?.token === "string" ? data.token : null;
      if (token) {
        try {
          localStorage.setItem("token", token);
        } catch {
          // ignore
        }
      }

      dispatch(signInSuccess(user));
      persistor.persist();
      await persistor.flush();

      navigate("/");
    } catch (err) {
      const axiosError = err as AxiosError<BackendError>;
      const data = axiosError.response?.data;

      if (data?.fieldErrors) {
        dispatch(signInFailure(data.fieldErrors));
      } else if (Array.isArray(data?.errors)) {
        const mapped: Record<string, string[]> = {};

        for (const msg of data.errors) {
          const lower = String(msg).toLowerCase();
          if (lower.includes("email")) {
            mapped.email = [...(mapped.email || []), msg];
          } else if (lower.includes("password")) {
            mapped.password = [...(mapped.password || []), msg];
          }
        }
        dispatch(signInFailure(mapped));
      } else if (data?.message) {
        dispatch(signInFailure({ general: [data.message] }));
      } else {
        dispatch(signInFailure({ general: ["Something went wrong"] }));
      }
    }
  };

  return (
    <AuthCard title="Sign In">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Field>
          <FieldLabel htmlFor="email" className="text-xs text-pearl-subtle">
            Email
          </FieldLabel>
          <Input
            id="email"
            type="email"
            placeholder="Enter email"
            {...register("email", {
              onChange: () => {
                clearErrors("email");
                if (isRecord(error) && error.email) {
                  dispatch(clearFieldError("email"));
                }
              },
            })}
            autoComplete="email"
          />
          {errors.email && <FieldError errors={[errors.email]} />}
          {renderFieldErrors("email")}
        </Field>

        <Field>
          <FieldLabel htmlFor="password" className="text-xs text-pearl-subtle">
            Password
          </FieldLabel>
          <PasswordInput
            id="password"
            placeholder="Enter password"
            {...register("password", {
              onChange: () => {
                clearErrors("password");
                if (isRecord(error) && error.password) {
                  dispatch(clearFieldError("password"));
                }
              },
            })}
            autoComplete="current-password"
          />
          {errors.password && <FieldError errors={[errors.password]} />}
          {renderFieldErrors("password")}
        </Field>

        <Button
          type="submit"
          loading={loading}
          loadingText="Signing In"
          fullWidth
        >
          Sign In
        </Button>

        <OAuth />
      </form>

      <p className="text-center text-pearl-subtle mt-4">
        Don’t have an account?{" "}
        <Link to="/signup">
          <span className="text-pearl-primary hover:text-pearl-primaryHover font-medium transition block">
            Sign Up
          </span>
        </Link>
      </p>
    </AuthCard>
  );
};

export default SignIn;
