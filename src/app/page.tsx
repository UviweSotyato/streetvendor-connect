// Import Link component from Next.js
import Link from "next/link";

// Main landing page component
export default function Home() {
  return (

    // Main page wrapper
    <main className="min-h-screen bg-[#121212] text-white">

      {/* ================= NAVBAR ================= */}
      <nav className="flex items-center justify-between px-6 py-5 border-b border-zinc-800">

        {/* Brand name */}
        <h1 className="text-2xl font-bold text-orange-500">
          StreetVendor Connect
        </h1>

        {/* Navigation links */}
        <div className="flex items-center gap-6">

          {/* Vendors page */}
          <Link
            href="/vendors"
            className="hover:text-orange-400 transition"
          >
            Vendors
          </Link>

          {/* Drivers page */}
          <Link
            href="/drivers"
            className="hover:text-orange-400 transition"
          >
            Drivers
          </Link>

          {/* Login button */}
          <Link
            href="/auth/login"
            className="bg-orange-500 text-black px-5 py-2 rounded-xl font-semibold hover:bg-orange-400 transition"
          >
            Login
          </Link>
        </div>
      </nav>

      {/* ================= HERO SECTION ================= */}
      <section className="flex flex-col items-center justify-center text-center px-6 py-28">

        {/* Main heading */}
        <h2 className="text-5xl md:text-7xl font-bold max-w-5xl leading-tight">

          Empowering{" "}

          {/* Highlighted text */}
          <span className="text-orange-500">
            Street Hustles
          </span>

          {" "}Through Technology
        </h2>

        {/* Supporting text */}
        <p className="text-zinc-400 mt-8 max-w-2xl text-lg leading-relaxed">

          Helping local vendors sell online, customers shop locally,
          and independent drivers earn through fast community-based delivery.
        </p>

        {/* Action buttons */}
        <div className="flex flex-col md:flex-row gap-4 mt-10">

          {/* Primary button */}
          <Link
            href="/auth/signup"
            className="bg-orange-500 text-black px-8 py-4 rounded-2xl font-semibold hover:bg-orange-400 transition"
          >
            Start Selling
          </Link>

          {/* Secondary button */}
          <Link
            href="/about"
            className="border border-zinc-700 px-8 py-4 rounded-2xl hover:border-orange-500 hover:text-orange-400 transition"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* ================= FEATURES SECTION ================= */}
      <section className="px-6 py-20">

        {/* Section title */}
        <h3 className="text-4xl font-bold text-center mb-16">
          Built For Communities
        </h3>

        {/* Features grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-[#1A1A1A] border border-zinc-800 rounded-3xl p-8 hover:border-orange-500 transition">

            <h4 className="text-2xl font-bold text-orange-500">
              Create Jobs
            </h4>

            <p className="text-zinc-400 mt-4 leading-relaxed">
              Empower local communities with digital opportunities for vendors
              and independent drivers.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-[#1A1A1A] border border-zinc-800 rounded-3xl p-8 hover:border-orange-500 transition">

            <h4 className="text-2xl font-bold text-orange-500">
              Support Vendors
            </h4>

            <p className="text-zinc-400 mt-4 leading-relaxed">
              Help street vendors reach more customers without needing
              expensive storefronts.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-[#1A1A1A] border border-zinc-800 rounded-3xl p-8 hover:border-orange-500 transition">

            <h4 className="text-2xl font-bold text-orange-500">
              Fast Deliveries
            </h4>

            <p className="text-zinc-400 mt-4 leading-relaxed">
              Connect customers with nearby drivers for affordable
              and reliable local deliveries.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CTA SECTION ================= */}
      <section className="px-6 py-24">

        <div className="bg-orange-500 rounded-3xl p-12 text-center">

          {/* CTA title */}
          <h3 className="text-4xl font-bold text-black">
            Build The Economy Together
          </h3>

          {/* CTA description */}
          <p className="text-black/80 mt-4 text-lg max-w-2xl mx-auto">
            StreetVendor Connect is more than an app —
            it is a movement to empower local businesses and communities.
          </p>

          {/* CTA button */}
          <Link
            href="/auth/signup"
            className="inline-block mt-8 bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:bg-zinc-900 transition"
          >
            Join The Movement
          </Link>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-zinc-800 py-8 text-center text-zinc-500">

        <p>
          © 2026 StreetVendor Connect — Empowering township economies.
        </p>
      </footer>
    </main>
  );
}