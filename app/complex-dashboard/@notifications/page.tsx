import Link from "next/link";

export default function NotificationsPage() {
  return (
    <div>
      <h1>
        Notifications Analytics{" "}
        <Link href="/complex-dashboard/archived">Archived</Link>
      </h1>
    </div>
  );
}
