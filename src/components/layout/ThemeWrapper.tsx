"use client";

import { useSelector } from "react-redux";
import { RootState } from "@/store";
import Navbar from "./Navbar";

export default function ThemeWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const { theme } = useSelector((state: RootState) => state.settings);

  return (
    <div
      style={{
        backgroundColor: theme === "dark" ? "#0a0a0a" : "#ffffff",
        color: theme === "dark" ? "#ededed" : "#0a0a0a",
        minHeight: "100vh",
        transition: "all 0.3s",
      }}
      suppressHydrationWarning
    >
      <Navbar />
      <main style={{ padding: "2rem" }}>{children}</main>
    </div>
  );
}
