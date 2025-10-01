"use client";
import React from "react";
import useAuthStore from "@/store/useAuthStore";

const ProfileModal = () => {
  const { isProfileOpen, closeProfile, user, logout } = useAuthStore();

  if (!isProfileOpen) return null;

  const handleLogOut = () => {
    logout();
    closeProfile();
  };

  return (
    <div
      className="fixed inset-0 bg-[#000000be]  flex justify-center items-center z-50"
      onClick={closeProfile}
    >
      <div
        className="bg-white rounded-lg p-6 w-[400px] shadow-lg"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-xl font-bold mb-4">Profile</h2>

        {user ? (
          <>
            <p className="flex items-center text-[18px] gap-2">
              <strong>Name:</strong> {user.name}
            </p>
            <p className="flex items-center text-[18px] gap-2">
              <strong>Email:</strong> {user.email}
            </p>

            <div className="flex  justify-between">
              <button
                onClick={handleLogOut}
                className="mt-4 px-4 cursor-pointer py-2 bg-red-500 text-white rounded"
              >
                Logout
              </button>
              <button
                onClick={closeProfile}
                className="mt-4 px-4 py-2 cursor-pointer bg-gray-400 text-white rounded"
              >
                Close
              </button>
            </div>
          </>
        ) : (
          <p>User not logged in</p>
        )}
      </div>
    </div>
  );
};

export default ProfileModal;
