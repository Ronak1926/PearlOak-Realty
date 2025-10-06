import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";


const SignUp = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  const renderFieldErrors = (name) => {
    const val = fieldErrors?.[name];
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
    // clear field-specific error as user edits
    if (fieldErrors[e.target.name]) {
      setFieldErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess("");
    setFieldErrors({});

    try {
      const res = await axios.post("/api/auth/signup", formData);
      setSuccess(res.data.message);
      setFormData({ username: "", email: "", password: "" });
      navigate("/");
    } catch (err) {
      const data = err.response?.data;
      console.log('Signup error payload:', data);
      if (data?.fieldErrors) {
        setFieldErrors(data.fieldErrors);
        // Do not show top-level banner; only field-level messages
      } else if (Array.isArray(data?.errors)) {
        // Fallback support for older API shape: errors: string[]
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
        setFieldErrors(mapped);
      } else if (data?.message) {
        // Avoid banner per UX request; optionally map to a generic field if desired
        // For now, do nothing so no top message is shown
      } else {
        // No banner per UX request
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 md:max-w-md mx-auto bg-white shadow-lg rounded-xl mt-10">
      <h1 className="text-3xl text-center font-bold mb-6 text-gray-800">
        Sign Up
      </h1>

      {/* No top-level error banner per UX preference */}
      {/* {success && <p className="text-green-600 text-center mb-4">{success}</p>} */}

      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-1">
          <label htmlFor="username" className="text-xs text-gray-600">Username</label>
          <input
            id="username"
            type="text"
            placeholder="Enter username"
            className={`border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition`}
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
            autoComplete="username"
          />
          {renderFieldErrors("username")}
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="email" className="text-xs text-gray-600">Email</label>
          <input
            id="email"
            type="email"
            placeholder="Enter email"
            className={`border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition`}
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            autoComplete="email"
          />
          {renderFieldErrors("email")}
        </div>

        <div className="flex flex-col gap-1 relative">
          <label htmlFor="password" className="text-xs text-gray-600">Password</label>
          <input
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter password"
            className={`border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-400 transition`}
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            autoComplete="new-password"
          />
          <div
            className="absolute right-3 top-1/2 cursor-pointer text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <AiOutlineEyeInvisible size={20} /> : <AiOutlineEye size={20} />}
          </div>
          {renderFieldErrors("password")}
        </div>

        <button
          type="submit"
          disabled={loading}
          className="bg-slate-700 text-white p-3 rounded-lg uppercase hover:opacity-95 disabled:opacity-70 flex items-center justify-center gap-2 transition-all"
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

      </form>

      <p className="text-center text-gray-600 mt-4">
        Already have an account?{" "}
        <Link to="/sign-in">
          <span className="text-indigo-600 hover:text-indigo-700 font-medium transition block">
            Sign In
          </span>
        </Link>
      </p>
    </div>
  );
};

export default SignUp;
