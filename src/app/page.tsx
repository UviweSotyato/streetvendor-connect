// Import Link from Next.js for navigation between pages
import Link from "next/link";

// Home page component
export default function Home() {
  return (

    // Main wrapper for the entire landing page
    <main className="min-h-screen bg-black text-white">

      {/* ================= NAVBAR ================= */}
      <nav className="flex items-center justify-between px-6 py-4 border-b border-zinc-800">

        {/* Logo / Brand Name */}
        <h1 className="text-2xl font-bold text-green-500">
          StreetVendor Connect
        </h1>

        {/* Navigation links */}
        <div className="flex gap-6 items-center">

          {/* Vendors page link */}
          <Link
            href="/vendors"
            className="hover:text-green-400 transition"
          >
            Vendors
          </Link>

          {/* Drivers page link */}
          <Link
            href="/drivers"
            className="hover:text-green-400 transition"
          >
            Drivers
          </Link>

          {/* Login button */}
          <Link
            href="/auth/login"
            className="bg-green-500 text-black px-4 py-2 rounded-lg font-semibold hover:bg-green-400 transition"
          >
            Login
          </Link>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-24">

        {/* Main headline */}
        <h2 className="text-5xl md:text-7xl font-bold max-w-4xl leading-tight">

          {/* Highlighted word */}
          Empowering{" "}

          <span className="text-green-500">
            Street Vendors
          </span>

          {" "}Through Technology
        </h2>

        {/* Supporting paragraph */}
        <p className="text-zinc-400 mt-6 max-w-2xl text-lg">

          StreetVendor Connect helps local vendors sell products online,
          customers order easily, and independent drivers deliver goods
          across communities in real time.
        </p>

        {/* Hero buttons container */}
        <div className="flex gap-4 mt-10">

          {/* Get Started button */}
          <Link
            href="/auth/signup"
            className="bg-green-500 text-black px-6 py-3 rounded-xl font-semibold hover:bg-green-400 transition"
          >
            Get Started
          </Link>

          {/* Learn More button */}
          <Link
            href="/about"
            className="border border-zinc-700 px-6 py-3 rounded-xl hover:border-green-500 hover:text-green-400 transition"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="px-6 py-20">

        {/* Section heading */}
        <h3 className="text-4xl font-bold text-center mb-14">
          Why StreetVendor Connect?
        </h3>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Feature card 1 */}
          <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800">

            {/* Feature title */}
            <h4 className="text-2xl font-semibold text-green-500">
              Create Jobs
            </h4>

            {/* Feature description */}
            <p className="text-zinc-400 mt-4">
              Empower communities by creating opportunities for vendors
              and independent drivers.
            </p>
          </div>

          {/* Feature card 2 */}
          <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800">

            <h4 className="text-2xl font-semibold text-green-500">
              Support Local Vendors
            </h4>

            <p className="text-zinc-400 mt-4">
              Give street vendors a digital platform to reach more customers
              and grow their businesses.
            </p>
          </div>

          {/* Feature card 3 */}
          <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800">

            <h4 className="text-2xl font-semibold text-green-500">
              Fast Delivery
            </h4>

            <p className="text-zinc-400 mt-4">
              Connect independent drivers with customers for fast,
              affordable local deliveries.
            </p>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-zinc-800 py-8 text-center text-zinc-500">

        {/* Footer text */}
        <p>
          © 2026 StreetVendor Connect. Empowering local economies.
        </p>
      </footer>
    </main>
  );
}