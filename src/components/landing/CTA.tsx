import Link from "next/link";

export default function CTA() {
  return (
    <section className="px-6 py-24">

      <div className="bg-orange-500 rounded-3xl p-12 text-center">

        <h3 className="text-4xl font-bold text-black">
          Build The Economy Together
        </h3>

        <p className="text-black/80 mt-4 text-lg max-w-2xl mx-auto">

          StreetVendor Connect is more than an app —
          it is a movement to empower local businesses.
        </p>

        <Link
          href="/auth/signup"
          className="inline-block mt-8 bg-black text-white px-8 py-4 rounded-2xl font-semibold hover:bg-zinc-900 transition"
        >
          Join The Movement
        </Link>
      </div>
    </section>
  );
}