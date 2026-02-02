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
import type { AppDispatch, RootState } from "@/redux/store";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, type SignInSchema } from "@/shared/validation/authSchemas";
import AuthCard from "@/shared/ui/AuthCard";
import Field from "@/shared/ui/Field";
import FieldError from "@/shared/ui/FieldError";
import FieldLabel from "@/shared/ui/FieldLabel";
import Input from "@/shared/ui/Input";
import PasswordInput from "@/shared/ui/PasswordInput";

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  interface FieldErrors {
    [key: string]: string[] | undefined;
  }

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
    const val = (error as any)?.[name];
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
      const user = (res as any)?.data?.user;

      dispatch(signInSuccess(user));
      navigate("/");
    } catch (err) {
      const axiosError = err as AxiosError<any>;
      const data = axiosError.response?.data;

      if (data?.fieldErrors) {
        dispatch(signInFailure(data.fieldErrors as FieldErrors));
      } else if (Array.isArray(data?.errors)) {
        const mapped: FieldErrors = {};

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
                if (error && (error as any).email) {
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
                if (error && (error as any).password) {
                  dispatch(clearFieldError("password"));
                }
              },
            })}
            autoComplete="current-password"
          />
          {errors.password && <FieldError errors={[errors.password]} />}
          {renderFieldErrors("password")}
        </Field>

        <button
          type="submit"
          disabled={loading}
          className="bg-pearl-primary text-pearl-bg p-3 rounded-lg uppercase hover:bg-pearl-primaryHover disabled:opacity-70 flex items-center justify-center gap-2 transition-all"
        >
          {loading ? "Signing In" : "Sign In"}
        </button>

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
