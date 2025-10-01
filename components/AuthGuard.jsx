"use client";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";

const AuthGuard = ({ children }) => {
  const router = useRouter();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/register");
    }
  }, [router]);

  return <>{children}</>;
};

export default AuthGuard;
