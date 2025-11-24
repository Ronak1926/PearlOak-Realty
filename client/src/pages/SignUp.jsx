import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import VisibilityOffOutlinedIcon from "@mui/icons-material/VisibilityOffOutlined";
import { useDispatch, useSelector } from "react-redux";
import { signInStart, signInSuccess, signInFailure, clearFieldError } from "../redux/user/userSlice";
import OAuth from "../components/OAuth";



const SignUp = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const { loading, error } = useSelector((state) => state.user);
  const [showPassword, setShowPassword] = useState(false);

  const renderFieldErrors = (name) => {
    const val = error?.[name];
    if (!val) return null;
    const messages = Array.isArray(val) ? val : [val];
    return (
      <ul className="mt-1 space-y-0.5">
        {messages.map((msg, idx) => (
          <li key={idx} className="text-xs text-red-500">{msg}</li>
        ))}
      </ul>
    );
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (error && error[e.target.name]) {
      dispatch(clearFieldError(e.target.name));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(signInStart());

    try {
      const res = await axios.post("/api/auth/signup", formData);
      const user = res?.data?.user;
      dispatch(signInSuccess(user));
      navigate("/");
    } catch (err) {
      const data = err.response?.data;
      console.log('Signup error payload:', data);
      if (data?.fieldErrors) {
        dispatch(signInFailure(data.fieldErrors));
      } else if (Array.isArray(data?.errors)) {
        const mapped = {};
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
    <div className="p-6 md:max-w-md mx-auto bg-lux-card border border-white/10 shadow-lux rounded-xl mt-10">
      <h1 className="text-3xl text-center font-bold mb-6 text-lux-text font-display">
        Sign Up
      </h1>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1">
          <label htmlFor="username" className="text-xs text-lux-subtle">Username</label>
          <input
            id="username"
            type="text"
            placeholder="Enter username"
            className={`bg-lux-surface text-lux-text placeholder:text-lux-subtle border border-white/10 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-lux-gold transition`}
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            autoComplete="username"
          />
          {renderFieldErrors("username")}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-xs text-lux-subtle">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Enter email"
            className={`bg-lux-surface text-lux-text placeholder:text-lux-subtle border border-white/10 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-lux-gold transition`}
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            autoComplete="email"
          />
          {renderFieldErrors("email")}
        </div>

        <div className="flex flex-col gap-1 relative">
          <label htmlFor="password" className="text-xs text-lux-subtle">Password</label>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            className={`bg-lux-surface text-lux-text placeholder:text-lux-subtle border border-white/10 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-lux-gold transition w-full`}
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            autoComplete="new-password"
          />
          <div
            className="absolute right-3 top-1/2 cursor-pointer text-lux-subtle hover:text-lux-text"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <VisibilityOffOutlinedIcon fontSize="small" />
            ) : (
              <VisibilityOutlinedIcon fontSize="small" />
            )}
          </div>
          {renderFieldErrors("password")}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-lux-gold text-black p-3 rounded-lg uppercase hover:bg-lux-goldMuted disabled:opacity-70 flex items-center justify-center gap-2 transition-all"
        >
          {loading ? (
            <>
              {/* Spinner */}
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

      <p className="text-center text-lux-subtle mt-4">
        Already have an account?{" "}
        <Link to="/signin">
          <span className="text-lux-gold hover:text-lux-goldMuted font-medium transition block">
            Sign In
          </span>
        </Link>
      </p>
    </div>
  );
};

export default SignUp;
