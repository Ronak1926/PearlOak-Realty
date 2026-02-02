import http from "@/lib/http";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import { useDispatch, useSelector } from "react-redux";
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
import { signUpSchema, type SignUpSchema } from "@/validation/authSchemas";

const SignUp: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { loading, error } = useSelector((state: RootState) => state.user);
  const [showPassword, setShowPassword] = useState(false);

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
    const val = (error as any)?.[name];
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
      const email = res?.data?.email || values.email;
      dispatch(signInSuccess(null));
      navigate(`/verify-email?email=${encodeURIComponent(email)}`);
    } catch (err: any) {
      const data = err.response?.data;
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
    <div className="p-6 md:max-w-md mx-auto bg-pearl-card border border-pearl-border shadow-pearl rounded-xl mt-10 text-pearl-text">
      <h1 className="text-3xl text-center font-bold mb-6 text-pearl-text font-display">
        Sign Up
      </h1>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
        <div className="flex flex-col gap-1">
          <label htmlFor="username" className="text-xs text-pearl-subtle">
            Username
          </label>
          <input
            id="username"
            type="text"
            placeholder="Enter username"
            className={`bg-pearl-mutedBtn text-pearl-text placeholder:text-pearl-subtle border border-pearl-border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pearl-primary transition`}
            {...register("username", {
              onChange: () => {
                clearErrors("username");
                if (error && (error as any).username) {
                  dispatch(clearFieldError("username"));
                }
              },
            })}
            autoComplete="username"
          />
          {errors.username && (
            <p className="mt-1 text-xs text-red-500">
              {errors.username.message}
            </p>
          )}
          {renderFieldErrors("username")}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-xs text-pearl-subtle">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter email"
            className={`bg-pearl-mutedBtn text-pearl-text placeholder:text-pearl-subtle border border-pearl-border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pearl-primary transition`}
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
          {errors.email && (
            <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
          )}
          {renderFieldErrors("email")}
        </div>

        <div className="flex flex-col gap-1 relative">
          <label htmlFor="password" className="text-xs text-pearl-subtle">
            Password
          </label>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            className={`bg-pearl-mutedBtn text-pearl-text placeholder:text-pearl-subtle border border-pearl-border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pearl-primary transition w-full`}
            {...register("password", {
              onChange: () => {
                clearErrors("password");
                if (error && (error as any).password) {
                  dispatch(clearFieldError("password"));
                }
              },
            })}
            autoComplete="new-password"
          />
          <div
            className="absolute right-3 top-8 cursor-pointer text-pearl-subtle hover:text-pearl-text"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <VisibilityOutlinedIcon fontSize="small" />
            ) : (
              <VisibilityOffOutlinedIcon fontSize="small" />
            )}
          </div>
          {errors.password && (
            <p className="mt-1 text-xs text-red-500">
              {errors.password.message}
            </p>
          )}
          {renderFieldErrors("password")}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-pearl-primary text-pearl-bg p-3 rounded-lg uppercase hover:bg-pearl-primaryHover disabled:opacity-70 flex items-center justify-center gap-2 transition-all"
        >
          {loading ? (
            <>
              <svg
                className="animate-spin h-5 w-5 text-white"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                ></circle>
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v8H4z"
                ></path>
              </svg>
              Signing Up
            </>
          ) : (
            "Sign Up"
          )}
        </button>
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
    </div>
  );
};

export default SignUp;
