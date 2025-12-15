import React from "react";

const cardStyles =
  "bg-amber-800 p-18 rounded-lg text-white max-w-lg max-h-full mb-4 shadow-lg shadow-amber-200";
export default function ComplexDashboardLayout({
  children,
  users,
  revenue,
  notifications,
}: {
  children: React.ReactNode;
  users: React.ReactNode;
  revenue: React.ReactNode;
  notifications: React.ReactNode;
}) {
  return (
    <div className="p-10">
      <div className="text-2xl mb-3.5">{children}</div>
      <div className="flex">
        <div className="flex flex-col mr-5">
          <div className={cardStyles}>{users}</div>
          <div className={cardStyles}>{revenue}</div>
        </div>
        <div className={`${cardStyles} flex flex-1`}>{notifications}</div>
      </div>
    </div>
  );
}
