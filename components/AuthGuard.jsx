"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/useAuthStore";

const AuthGuard = ({ children }) => {
  const router = useRouter();
  const { user } = useAuthStore();

  useEffect(() => {
    if (user === null) {
      router.push("/register");
    }
  }, [user, router]);

  return <>{children}</>;
};

export default AuthGuard;
