"use client";
import { useState } from "react";
import Card from "../(components)/card";

export default function ComplexDashboardLayout({
  children,
  users,
  revenue,
  notifications,
  login,
}: {
  children: React.ReactNode;
  users: React.ReactNode;
  revenue: React.ReactNode;
  notifications: React.ReactNode;
  login: React.ReactNode;
}) {
  const [isloggedIn, setIsLoggedIn] = useState(false);

  if (!isloggedIn) {
    return (
      <>
        <Card>{login}</Card>
        <button onClick={() => setIsLoggedIn(!isloggedIn)}>Login here</button>
      </>
    );
  }
  return (
    <div className="p-10">
      <div className="text-2xl mb-3.5">{children}</div>
      <div className="flex">
        <div className="flex flex-col mr-5">
          <Card>{users}</Card>
          <Card>{revenue}</Card>
        </div>
        <Card>{notifications}</Card>
      </div>
    </div>
  );
}
