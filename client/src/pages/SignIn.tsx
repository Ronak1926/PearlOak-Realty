import { AxiosError } from 'axios'
import http from '@/lib/http'

import React, { ChangeEvent, FormEvent, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined'
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined'
import { useDispatch, useSelector } from 'react-redux'
import { signInStart, signInFailure, signInSuccess, clearFieldError } from '@/redux/user/userSlice'
import OAuth from '@/components/OAuth'
import type { AppDispatch, RootState } from '@/redux/store'

const SignIn: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  interface SignInFormData {
    email: string;
    password: string;
  }

  interface FieldErrors {
    [key: string]: string[] | undefined;
  }

  const [formData, setFormData] = useState<SignInFormData>({
    email: "",
    password: "",
  });

  const { loading, error } = useSelector((state: RootState) => state.user);

  const [showPassword, setShowPassword] = useState(false);

  // Render field-specific errors from Redux
  const renderFieldErrors = (name: string) => {
    const val = error?.[name];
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

  // Input change handler
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear specific error when user begins typing
    if (error && error[name]) {
      dispatch(clearFieldError(name));
    }
  };

  // Submit handler
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    dispatch(signInStart());

    try {
      const res = await http.post("/auth/signin", formData);
      const user = res?.data?.user;

      dispatch(signInSuccess(user));
      navigate("/");
    } catch (err) {
      const axiosError = err as AxiosError<any>;
      const data = axiosError.response?.data;

      console.log("Signin error payload:", data);

      if (data?.fieldErrors) {
        dispatch(signInFailure(data.fieldErrors as FieldErrors));
      } else if (Array.isArray(data?.errors)) {
        const mapped: FieldErrors = {};
        for (const msg of data.errors) {
          const lower = msg.toLowerCase();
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
    <div className="p-6 md:max-w-md mx-auto bg-pearl-card border border-pearl-border shadow-pearl rounded-xl mt-10 text-pearl-text">
      <h1 className="text-3xl text-center font-bold mb-6 text-pearl-text font-display">
        Sign In
      </h1>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {/* Email */}
        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-xs text-pearl-subtle">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="Enter email"
            className="bg-pearl-mutedBtn text-pearl-text placeholder:text-pearl-subtle border border-pearl-border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pearl-primary transition"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            autoComplete="email"
          />
          {renderFieldErrors("email")}
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1 relative">
          <label htmlFor="password" className="text-xs text-pearl-subtle">
            Password
          </label>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            className="bg-pearl-mutedBtn text-pearl-text placeholder:text-pearl-subtle border border-pearl-border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pearl-primary transition w-full"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            autoComplete="current-password"
          />
          <div
            className="absolute right-3 top-9 cursor-pointer text-pearl-subtle hover:text-pearl-text"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? (
              <VisibilityOutlinedIcon fontSize="small" />
            ) : (
              <VisibilityOffOutlinedIcon fontSize="small" />
            )}
          </div>
          {renderFieldErrors("password")}
        </div>

        {/* Submit Button */}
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
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12c0-3.036 2.057-5.824 6-6.908 3.946.084 6 .908 6 2.83V20H6a1 1 0 01-1-1V16a2 2 0 014-2z"
                ></path>
              </svg>
              Signing In
            </>
          ) : (
            "Sign In"
          )}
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
    </div>
  );
};

export default SignIn;