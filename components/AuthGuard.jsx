"use client";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/useAuthStore";

const AuthGuard = ({ children }) => {
  const router = useRouter();
  const { user } = useAuthStore();
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated && user === null) {
      router.push("/register");
    }
  }, [hydrated, user, router]);

  if (!hydrated) return null;

  return <>{children}</>;
};

export default AuthGuard;
