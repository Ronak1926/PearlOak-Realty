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

const OAuth: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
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
      dispatch(propertyApi.util.resetApiState());
      dispatch(userApi.util.resetApiState());
      await persistor.purge();
      try {
        localStorage.removeItem("token");
      } catch {
        // ignore
      }
      const token =
        typeof res?.data?.token === "string" ? res.data.token : null;
      if (token) {
        try {
          localStorage.setItem("token", token);
        } catch {
          // ignore
        }
      }

      dispatch(signInSuccess(res?.data?.user));
      persistor.persist()
      await persistor.flush()
      navigate("/");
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
    <Button
      type="button"
      onClick={handleGoogleClick}
      loading={loading}
      loadingText="Continuing with Google"
      fullWidth
    >
      Continue With Google
    </Button>
  );
};

export default OAuth;
