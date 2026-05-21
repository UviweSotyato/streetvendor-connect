import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center px-6 py-28">

      <h2 className="text-5xl md:text-7xl font-bold max-w-5xl leading-tight">

        Empowering{" "}

        <span className="text-orange-500">
          Street Hustles
        </span>

        {" "}Through Technology
      </h2>

      <p className="text-zinc-400 mt-8 max-w-2xl text-lg leading-relaxed">

        Helping local vendors sell online, customers shop locally,
        and independent drivers earn through fast community-based delivery.
      </p>

      <div className="flex flex-col md:flex-row gap-4 mt-10">

        <Link
          href="/auth/signup"
          className="bg-orange-500 text-black px-8 py-4 rounded-2xl font-semibold hover:bg-orange-400 transition"
        >
          Start Selling
        </Link>

        <Link
          href="/about"
          className="border border-zinc-700 px-8 py-4 rounded-2xl hover:border-orange-500 hover:text-orange-400 transition"
        >
          Learn More
        </Link>
      </div>
    </section>
  );
}