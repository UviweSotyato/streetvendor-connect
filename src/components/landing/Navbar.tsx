import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-5 border-b border-zinc-800">

      <h1 className="text-2xl font-bold text-orange-500">
        StreetVendor Connect
      </h1>

      <div className="flex items-center gap-6">

        <Link
          href="/vendors"
          className="hover:text-orange-400 transition"
        >
          Vendors
        </Link>

        <Link
          href="/drivers"
          className="hover:text-orange-400 transition"
        >
          Drivers
        </Link>

        <Link
          href="/auth/login"
          className="bg-orange-500 text-black px-5 py-2 rounded-xl font-semibold hover:bg-orange-400 transition"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}