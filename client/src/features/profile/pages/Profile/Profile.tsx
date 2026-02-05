import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "@/redux/store";
import type { AppDispatch } from "@/redux/store";
import { signOut } from "@/redux/user/userSlice";
import { useNavigate } from "react-router-dom";
import { http } from "@/lib/http";
import ConfirmModal from "@/components/ConfirmModal";
import Button from "@/shared/ui/Button";
import Card from "@/shared/ui/Card";

const Profile: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const [confirmType, setConfirmType] = useState<null | "signout" | "delete">(
    null
  );

  const handleSignOut = async () => {
    setConfirmType("signout");
  };

  const handleDelete = async () => {
    setConfirmType("delete");
  };

  const { currentUser } = useSelector((state: RootState) => state.user);
  return (
    <div className="p-3 max-w-lg mx-auto bg-pearl-bg text-pearl-text">
      <h1 className="text-3xl font-semibold text-center my-7 text-pearl-text font-display">
        Profile
      </h1>
      <Card>
        <form className="flex flex-col gap-4 p-4">
          <img
            src={currentUser?.avatar}
            alt="profile"
            className="rounded-full h-24 w-24 object-cover cursor-pointer self-center mt-2 ring-1 ring-white/10"
          />
          <input
            type="text"
            placeholder="username"
            id="username"
            className="bg-pearl-card text-pearl-text placeholder:text-pearl-subtle border border-pearl-border p-2 md:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pearl-primary"
          />
          <input
            type="email"
            placeholder="email"
            id="email"
            className="bg-pearl-card text-pearl-text placeholder:text-pearl-subtle border border-pearl-border p-2 md:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pearl-primary"
          />
          <input
            type="password"
            placeholder="password"
            id="password"
            className="bg-pearl-card text-pearl-text placeholder:text-pearl-subtle border border-pearl-border p-2 md:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-pearl-primary"
          />
          <Button type="submit" fullWidth>
            Update
          </Button>
        </form>
      </Card>
      <div className="flex justify-center items-center gap-4 mt-5">
        <Button variant="secondary" onClick={handleDelete}>
          Delete account
        </Button>

        <Button variant="secondary" onClick={handleSignOut}>
          Sign out
        </Button>
      </div>
      <ConfirmModal
        open={!!confirmType}
        title={confirmType === "delete" ? "Delete Account" : "Signout"}
        description={
          confirmType === "delete"
            ? "This will permanently delete your account. continue?"
            : "Are you sure you want to signout?"
        }
        confirmText={confirmType === "delete" ? "Delete" : "Signout"}
        confirmVariant={confirmType === "delete" ? "danger" : "primary"}
        onCancel={() => setConfirmType(null)}
        onConfirm={async () => {
          try {
            if (confirmType === "delete") {
              await http.delete("/user/me");
            }
            try {
              localStorage.removeItem("token");
            } catch {
              // ignore
            }
            await dispatch(signOut());
            navigate("/");
          } catch (e) {
            if (confirmType === "delete") {
              console.log("Failed to delete account", e);
            }
          } finally {
            setConfirmType(null);
          }
        }}
      />
    </div>
  );
};

export default Profile;
