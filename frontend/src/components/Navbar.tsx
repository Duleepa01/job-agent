import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="border-b p-4 flex gap-6">
      <Link href="/dashboard" className="font-medium hover:underline">
        Dashboard
      </Link>
      <Link href="/jobs" className="font-medium hover:underline">
        Jobs
      </Link>
      <Link href="/applications" className="font-medium hover:underline">
        Applications
      </Link>
      <Link href="/profile" className="font-medium hover:underline">
        Profile
      </Link>
    </nav>
  );
}