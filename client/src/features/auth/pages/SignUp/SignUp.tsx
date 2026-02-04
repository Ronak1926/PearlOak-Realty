import http from "@/lib/http";
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AxiosError } from "axios";
import {
  signInStart,
  signInSuccess,
  signInFailure,
  clearFieldError,
} from "@/redux/user/userSlice";
import OAuth from "@/components/OAuth";
import type { AppDispatch, RootState } from "@/redux/store";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, type SignUpSchema } from "@/shared/validation/authSchemas";
import AuthCard from "@/shared/ui/AuthCard";
import Button from "@/shared/ui/Button";
import Field from "@/shared/ui/Field";
import FieldError from "@/shared/ui/FieldError";
import FieldLabel from "@/shared/ui/FieldLabel";
import Input from "@/shared/ui/Input";
import PasswordInput from "@/shared/ui/PasswordInput";

type SignUpResponse = {
  email?: string;
};

type BackendError = {
  fieldErrors?: Record<string, string[]>;
  errors?: string[];
  message?: string;
};

const isRecord = (v: unknown): v is Record<string, unknown> =>
  Boolean(v) && typeof v === "object";

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.user);

  const {
    register,
    handleSubmit,
    formState: { errors },
    clearErrors,
  } = useForm<SignUpSchema>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
    mode: "onSubmit",
  });

  const renderFieldErrors = (name: keyof SignUpSchema | "general") => {
    const val = isRecord(error) ? (error[name] as unknown) : undefined;
    if (!val) return null;
    const messages = Array.isArray(val) ? val : [val];
    return (
      <ul className="mt-1 space-y-0.5">
        {messages.map((msg: string, idx: number) => (
          <li key={idx} className="text-xs text-red-500">
            {msg}
          </li>
        ))}
      </ul>
    );
  };

  const onSubmit = async (values: SignUpSchema) => {
    dispatch(signInStart());

    try {
      const res = await http.post("/auth/signup", values);
      const email = (res as { data?: SignUpResponse })?.data?.email || values.email;
      dispatch(signInSuccess(null));
      navigate(`/verify-email?email=${encodeURIComponent(email)}`);
    } catch (err: unknown) {
      const data = (err as AxiosError<BackendError>)?.response?.data;
      if (data?.fieldErrors) {
        dispatch(signInFailure(data.fieldErrors));
      } else if (Array.isArray(data?.errors)) {
        const mapped: Record<string, string[]> = {};
        for (const msg of data.errors) {
          const lower = String(msg).toLowerCase();
          if (lower.includes("username")) {
            if (!mapped.username) mapped.username = [];
            mapped.username.push(msg);
          } else if (lower.includes("email")) {
            if (!mapped.email) mapped.email = [];
            mapped.email.push(msg);
          } else if (lower.includes("password")) {
            if (!mapped.password) mapped.password = [];
            mapped.password.push(msg);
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
    <AuthCard title="Sign Up">
      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <Field>
          <FieldLabel htmlFor="username" className="text-xs text-pearl-subtle">
            Username
          </FieldLabel>
          <Input
            id="username"
            type="text"
            placeholder="Enter username"
            {...register("username", {
              onChange: () => {
                clearErrors("username");
                if (isRecord(error) && error.username) {
                  dispatch(clearFieldError("username"));
                }
              },
            })}
            autoComplete="username"
          />
          {errors.username && <FieldError errors={[errors.username]} />}
          {renderFieldErrors("username")}
        </Field>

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
            autoComplete="new-password"
          />
          {errors.password && <FieldError errors={[errors.password]} />}
          {renderFieldErrors("password")}
        </Field>

        <Button type="submit" loading={loading} loadingText="Signing Up" fullWidth>
          Sign Up
        </Button>
        <OAuth />
      </form>

      <p className="text-center text-pearl-subtle mt-4">
        Already have an account?{" "}
        <Link to="/signin">
          <span className="text-pearl-primary hover:text-pearl-primaryHover font-medium transition block">
            Sign In
          </span>
        </Link>
      </p>
    </AuthCard>
  );
};

export default SignUp;
